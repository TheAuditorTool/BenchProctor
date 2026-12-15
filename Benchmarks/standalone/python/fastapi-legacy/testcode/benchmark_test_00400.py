# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse


router = APIRouter()


@router.post("/approve/{id:path}")
async def approve_parcels(request: Request, id: str):
    path_value = id
    parts = str(path_value).split(',')
    data = ' '.join(parts)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return {"updated": True}
