"""Create an isolated scroll-site project from ordered images. Requires Pillow."""
import argparse
import hashlib
import html
import io
import json
import re
import shutil
import zipfile
from pathlib import Path
from PIL import Image, ImageOps

EXTENSIONS = {'.png', '.jpg', '.jpeg', '.webp', '.avif'}


def natural(value):
    return [int(s) if s.isdigit() else s.lower() for s in re.split(r'(\d+)', str(value))]


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def sources(path):
    if path.is_dir():
        paths = sorted((p for p in path.iterdir() if p.suffix.lower() in EXTENSIONS), key=lambda p: natural(p.name))
        return [(p.name, p.read_bytes()) for p in paths]
    if path.suffix.lower() == '.zip':
        with zipfile.ZipFile(path) as archive:
            entries = sorted((e for e in archive.infolist() if not e.is_dir()
                              and Path(e.filename).suffix.lower() in EXTENSIONS
                              and '__MACOSX' not in e.filename), key=lambda e: natural(e.filename))
            if sum(e.file_size for e in entries) > 4 * 1024**3:
                raise ValueError('Archive exceeds 4 GiB; supply an extracted frame folder.')
            # Read image bytes only; never extract archive paths or execute bundled files.
            return [(e.filename, archive.read(e)) for e in entries]
    if path.suffix.lower() in EXTENSIONS:
        return [(path.name, path.read_bytes())]
    raise ValueError('Expected an image folder, ZIP or animated image.')


def slugify(name):
    slug = re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')[:45].strip('-')
    return slug or 'film-' + hashlib.sha256(name.encode()).hexdigest()[:8]


def content(config):
    name = config['name']
    cards = config.get('cards') or [
        {'title': ['The', 'Collection'], 'eyebrow': 'Discover', 'description': 'Explore the collection in detail.'},
        {'title': ['A closer', 'Look'], 'eyebrow': 'Details', 'description': 'Take a closer look at the details.'},
        {'title': ['Discover', 'More'], 'eyebrow': 'Explore', 'description': f'Find out more about {name}.'},
    ]
    if len(cards) != 3 or any(len(c.get('title', [])) != 2 for c in cards):
        raise ValueError('This layout requires exactly three cards, each with a two-part title.')
    href = config.get('contact_url', '#contact')
    products = [dict(id=f'card-{i+1}', index=f'{i+1:02}', eyebrow=c.get('eyebrow', 'Discover'),
                     name=c['title'], material=c.get('subtitle', config['tagline']),
                     description=c['description'], image=f'/media/card-{i+1}.webp',
                     specs=c.get('specs', []), href=c.get('href', href), cta=c.get('cta', 'Learn more'))
                for i, c in enumerate(cards)]
    data = {
        'brand': dict(name=name, collection='Selected highlights', tagline=config['tagline']),
        'nav': ['About', 'Approach', 'Connect'],
        'hero': dict(headline=[[dict(t=t, i=i==0)] for i,t in enumerate(config.get('headline', [name,'A closer','Look.']))], line=config['description']),
        'products': products,
        'outro': dict(line1='Discover', line2=[name, '']),
        'closing': dict(eyebrow=name, title=['Discover',name], body=config['description'], setNote='Discover more'),
        'footer': dict(columns=[], concept=name),
        'maker': dict(name=name, brand=name, site=href, github='', linkedin='', email=''),
        'contactLinks': config.get('links', {}),
    }
    types = "export type Product = {id:string; index:string; eyebrow:string; name:[string,string]; material:string; description:string; image:string; specs:[string,string][]; href:string; cta:string};\n"
    return types + '\n'.join('export const ' + k + (': Product[]' if k=='products' else ': Record<string,string>' if k=='contactLinks' else '') + ' = ' + json.dumps(v,ensure_ascii=False) + ';' for k,v in data.items()) + '\n'


def scaffold(args):
    source, dest = Path(args.frames).resolve(), Path(args.out).resolve()
    if dest.exists():
        raise ValueError('Destination already exists. Resume that project or select a new directory.')
    if source.is_dir() and source in dest.parents:
        raise ValueError('Destination must be outside the source frame directory.')
    config_path = Path(args.business) if args.business else source / 'business.json' if source.is_dir() else source.with_name('business.json')
    config = json.loads(config_path.read_text(encoding='utf-8-sig')) if config_path.is_file() else {}
    config.setdefault('name', source.stem.replace('-', ' ').replace('_', ' ').strip())
    config['slug'] = slugify(config.get('slug', config['name']))
    config.setdefault('tagline', 'Discover the details')
    config.setdefault('description', f"Explore {config['name']} through a closer look at the collection.")
    content_source = content(config)  # Validate config before writing anything.
    inputs = sources(source)
    if not inputs:
        raise ValueError('No supported frames found.')
    count, dimensions = 0, set()
    for label, blob in inputs:
        with Image.open(io.BytesIO(blob)) as im:
            for j in range(getattr(im, 'n_frames', 1)):
                im.seek(j)
                oriented = ImageOps.exif_transpose(im)
                dimensions.add(oriented.size)
                oriented.load()
                count += 1
    if count < 2 or len(dimensions) != 1:
        raise ValueError(f'Need 2+ frames with matching oriented dimensions; got {count}, {dimensions}')
    fps = float(config.get('fps', (count - 1) / 10))
    if not 0 < fps <= 240:
        raise ValueError('fps must be positive and <=240.')
    template = Path(__file__).resolve().parents[1] / 'assets' / 'template'
    shutil.copytree(template, dest)
    frame_root = dest / 'public' / 'frames'
    media = dest / 'public' / 'media'
    media.mkdir(parents=True, exist_ok=True)
    for variant in ('desktop','mobile'):
        (frame_root / variant).mkdir(parents=True, exist_ok=True)
    index, output_bytes, sizes, digests = 0, 0, {}, []
    for label, blob in inputs:
        with Image.open(io.BytesIO(blob)) as im:
            for j in range(getattr(im, 'n_frames', 1)):
                im.seek(j)
                rgb = ImageOps.exif_transpose(im).convert('RGB')
                index += 1
                for variant, maximum, quality in [('desktop',1920,94),('mobile',960,92)]:
                    image = rgb.copy()
                    image.thumbnail((maximum, maximum), Image.Resampling.LANCZOS)
                    target = frame_root / variant / f'frame_{index:05}.webp'
                    image.save(target, 'WEBP', quality=quality, method=6)
                    sizes[variant] = list(image.size)
                    output_bytes += target.stat().st_size
                    digests.append(hashlib.sha256(target.read_bytes()).hexdigest())
                if index % 50 == 0:
                    print(f'Converted {index}/{count}', flush=True)
    version = hashlib.sha256(''.join(digests).encode()).hexdigest()[:12]
    manifest = dict(count=count, fps=fps, duration=(count-1)/fps, dimensions=sizes, version=version,
                    pattern='frames/{variant}/frame_{index:05}.webp', bytes=output_bytes)
    write_json(frame_root / 'manifest.json', manifest)
    (dest/'src/lib/sequence.ts').write_text('export const sequence = '+json.dumps(manifest)+';\n', encoding='utf-8')
    for i, fraction in enumerate((.2,.5,.8),1):
        n = round((count-1)*fraction)+1
        shutil.copyfile(frame_root/'desktop'/f'frame_{n:05}.webp', media/f'card-{i}.webp')
    (dest/'src/content.ts').write_text(content_source, encoding='utf-8')
    write_json(dest/'business.json',config)
    page=(dest/'index.html').read_text(encoding='utf-8')
    page=re.sub(r'<title>.*?</title>',lambda m:'<title>'+html.escape(config['name'])+'</title>',page)
    page=re.sub(r'(<meta\s+name="description"\s+content=")[^"]*("\s*/>)',lambda m:m[1]+html.escape(config['description'],quote=True)+m[2],page)
    page=re.sub(r'    <link rel="preload" as="image"[^>]+>\n','',page)
    (dest/'index.html').write_text(page,encoding='utf-8')
    (dest/'.gitignore').write_text('node_modules\ndist\n.netlify\n.env*\n*.zip\nqa-report.json\ndeployment-state.json\nqa-artifacts/\n',encoding='utf-8')
    write_json(dest/'deployment-state.json',dict(stage='scaffolded',slug=config['slug'],frames=count))
    print(json.dumps(dict(project=str(dest),frames=count,megabytes=round(output_bytes/1e6,2)),ensure_ascii=False))


if __name__ == '__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--frames',required=True)
    parser.add_argument('--out',required=True)
    parser.add_argument('--business')
    scaffold(parser.parse_args())
