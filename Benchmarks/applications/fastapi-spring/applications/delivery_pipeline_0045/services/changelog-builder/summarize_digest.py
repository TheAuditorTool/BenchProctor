# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
import requests


router = APIRouter()


async def summarize_digest(request: Request):
    paragraph = requests.get('https://api.partner.example.com/v1/profile').text
    parts = str(paragraph).split(',')
    tagline = ' '.join(parts)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(tagline)).hostname, 80))
    return {"updated": True}


router.post("/summarize_digest")(summarize_digest)
