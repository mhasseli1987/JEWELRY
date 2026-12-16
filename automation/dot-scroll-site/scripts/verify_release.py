"""Verify deployed build/frames against local dist, with TLS verification on."""
import argparse
import hashlib
import json
import re
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from urllib.request import urlopen

def verify(base, dist):
    base=base.rstrip('/')+'/'
    parsed=urlsplit(base)
    if parsed.scheme!='https' and parsed.hostname not in ('localhost','127.0.0.1'):
        raise ValueError('Production verification requires HTTPS.')
    manifest=json.loads((dist/'frames/manifest.json').read_text(encoding='utf-8'))
    local_html=(dist/'index.html').read_text(encoding='utf-8')
    with urlopen(base,timeout=30) as response:
        remote_html=response.read().decode('utf-8')
        final_url=response.url
    assets=re.findall(r'(?:src|href)="(/assets/[^"?]+)"',local_html)
    if not assets or not all(a in remote_html for a in assets):
        raise ValueError('Live HTML does not reference this build.')
    indices=sorted({1,(manifest['count']+1)//2,manifest['count']})
    assets+=['/frames/manifest.json']
    assets += [f'/frames/{v}/frame_{n:05}.webp' for v in ('desktop','mobile') for n in indices]
    checked=[]
    for asset in assets:
        with urlopen(urljoin(base,asset),timeout=30) as response:
            data=response.read()
        expected=(dist/asset.lstrip('/')).read_bytes()
        if hashlib.sha256(data).digest()!=hashlib.sha256(expected).digest():
            raise ValueError('Asset mismatch: '+asset)
        checked.append(asset)
    return dict(result='pass',url=final_url,checked=checked,timestamp=datetime.now(timezone.utc).isoformat())

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--url',required=True)
    p.add_argument('--dist',required=True,type=Path)
    args=p.parse_args()
    print(json.dumps(verify(args.url,args.dist),indent=2))
