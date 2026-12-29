"""Check one image with the Veriflied API.

Usage:
    export VERIFLIED_URL=...   # shown at https://www.veriflied.dk/en/developers
    export VERIFLIED_KEY=...
    python check_image.py photo.jpg
"""
import os
import sys

import requests

MEANING = {
    "AI_GENERATED": "Signs of AI",
    "REAL": "No clear signs of AI",
    "PROBABLY_REAL": "No clear signs of AI",
}


def check(path: str) -> str:
    url = os.environ["VERIFLIED_URL"].rstrip("/") + "/customer/v1/predict"
    with open(path, "rb") as f:
        r = requests.post(url, headers={"X-API-Key": os.environ["VERIFLIED_KEY"]}, files={"image": f}, timeout=120)
    r.raise_for_status()
    band = r.json()["predictions"][0]["display"]["band"]
    return MEANING.get(band, band)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("usage: python check_image.py <image>")
    print(check(sys.argv[1]))
