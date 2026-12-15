# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from pydantic import create_model


router = APIRouter()


async def export_checkpoint(request: Request):
    blurb = request.headers.get('authorization', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    restock = blurb if blurb else 'default'
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(restock)).hostname, 80))
    return {"updated": True}


router.post("/export_checkpoint")(export_checkpoint)
