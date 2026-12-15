# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse


router = APIRouter()


@router.post("/prune_bundle")
async def prune_bundle(request: Request):
    synopsis = request.cookies.get('session_token', '')
    if synopsis:
        montage = synopsis
    else:
        montage = ''
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(montage), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(rendition)).hostname, 80))
    return {"updated": True}
