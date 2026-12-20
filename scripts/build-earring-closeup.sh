#!/usr/bin/env bash
# Build the earring zoom from the original 24 fps video. Fit the camera motion
# between adjacent source frames, not a dissolve or blockwise morph of the face.
set -euo pipefail
cd "$(dirname "$0")/.."
temp="$(mktemp -d)"
trap 'rm -rf "$temp"' EXIT
output=public/frames/earring-closeup-v1
mkdir -p "$output"
ffmpeg -v error -threads 1 -filter_threads 1 -i 1.mp4 -an \
  -vf "select='between(n,23,32)'" -fps_mode passthrough -threads 1 \
  -start_number 24 "$temp/%02d.png"

encode() {
  local source=$1 output_name=$2 filter=$3
  ffmpeg -y -v error -threads 1 -filter_threads 1 -i "$temp/$source.png" \
    -vf "$filter" -frames:v 1 -c:v libwebp -threads 1 -quality 83 \
    -compression_level 4 "$output/$output_name.webp"
}

sharp='unsharp=5:5:0.65:5:5:0'
for slot in 25 26 {28..35}; do
  if [[ "$slot" -le 26 ]]; then source=$((slot - 1)); else source=$((slot - 2)); fi
  printf -v dst '%04d' "$slot"
  encode "$source" "$dst" "$sharp"
done

# Corner coordinates halfway between each pair's measured similarity transforms
# (720 × 1280 source). Source-frame matches use static scene/face features;
# the output always samples one intact original, preserving the earring shape.
while read -r source dst x0 y0 x1 y1 x2 y2 x3 y3; do
  encode "$source" "$dst" \
    "perspective=x0=$x0:y0=$y0:x1=$x1:y1=$y1:x2=$x2:y2=$y2:x3=$x3:y3=$y3:interpolation=cubic:sense=destination,$sharp"
done <<'TRANSFORMS'
24 0025-half -22.68 -18.37 738.53 -18.34 -22.73 1334.90 738.48 1334.92
25 0027      -28.61 -22.63 742.40 -23.32 -27.39 1348.05 743.62 1347.37
26 0028-half -32.41 -27.54 746.94 -27.99 -31.61 1357.97 747.74 1357.52
27 0029-half -36.82 -32.33 751.65 -32.69 -36.18 1369.39 752.29 1369.03
28 0030-half -41.08 -37.72 756.73 -37.47 -41.51 1380.61 756.30 1380.86
29 0031-half -46.20 -43.79 759.53 -43.16 -47.33 1388.61 758.40 1389.25
30 0032-half -31.74 -35.19 751.98 -30.29 -40.45 1358.09 743.27 1362.99
31 0033-half -18.16 -25.88 744.08 -19.43 -29.62 1329.23 732.63 1335.68
32 0034-half -7.78 -16.98 738.03 -9.86 -20.44 1308.89 725.36 1316.01
TRANSFORMS
