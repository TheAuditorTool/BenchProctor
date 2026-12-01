# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse


router = APIRouter()


@router.post("/load_record")
async def load_record(request: Request):
    phrase = request.headers.get('authorization', '')
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    s = socket.create_connection((urllib.parse.urlparse(str(handshake)).hostname, 80))
    s.close()
    return {"updated": True}
