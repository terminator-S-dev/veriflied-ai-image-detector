#!/usr/bin/env bash
# Check one image with the Veriflied API.
#   export VERIFLIED_URL=...   # shown at https://www.veriflied.dk/en/developers
#   export VERIFLIED_KEY=...
#   ./check_image.sh photo.jpg
set -euo pipefail
curl -sS "${VERIFLIED_URL%/}/customer/v1/predict" \
  -H "X-API-Key: ${VERIFLIED_KEY}" \
  -F "image=@${1:?usage: ./check_image.sh <image>}"
echo
