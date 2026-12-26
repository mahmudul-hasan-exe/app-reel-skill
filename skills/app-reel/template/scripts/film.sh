#!/bin/bash
# scripts/film.sh test  <Id> [every]        a sheet of small pictures of the whole film: out/<Id>-sheet.png
# scripts/film.sh final <Id> <name> [4k]    out/<name>.mp4, measured, with a sheet made from the finished file
# scripts/film.sh cover <Id> <name>         out/<name>.png
# Needs ffmpeg. Temporary files go to $WORK (default: ./.work in the project).
set -euo pipefail
cd "$(dirname "$0")/.."
export WORK="${WORK:-$PWD/.work}" TMPDIR="${WORK:-$PWD/.work}"
mkdir -p out "$WORK"
kind=$1 id=$2 name=${3:-}
npx tsc
npx remotion bundle --out-dir "$WORK/bundle" >/dev/null
jobs=${JOBS:-4}
case $kind in
  test)
    run=$(mktemp -d "$WORK/seq-XXXXXX")
    npx remotion render "$WORK/bundle" "$id" "$run" --sequence --image-format=jpeg --every-nth-frame="${name:-40}" --scale=0.4 --concurrency="$jobs" | tail -1
    ffmpeg -v error -y -framerate 1 -pattern_type glob -i "$run/*.jpeg" -vf "scale=240:-1,tile=9x7" -frames:v 1 "out/$id-sheet.png"
    echo "out/$id-sheet.png" ;;
  final)
    size=(--crf=15); [ "${4:-}" = 4k ] && size=(--scale=2 --crf=14 --jpeg-quality=100)
    npx remotion render "$WORK/bundle" "$id" "out/$name.mp4" "${size[@]}" --concurrency="$jobs" --color-space=bt709 --audio-bitrate=256k | tail -1
    ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate:format=duration,size -of compact "out/$name.mp4"
    ffmpeg -hide_banner -nostats -i "out/$name.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
    ffmpeg -v error -y -i "out/$name.mp4" -vf "fps=2,scale=200:-1,tile=11x8" -frames:v 1 "out/$name-sheet.png"
    echo "out/$name-sheet.png" ;;
  cover) npx remotion still "$WORK/bundle" "$id" "out/$name.png" | tail -1 ;;
esac
