# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import socket
import urllib.parse


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/verify_snapshot")
async def verify_snapshot(request: Request):
    caption = getattr((await request.form()).get('upload'), 'filename', '')
    form = FormData(payload=caption)
    bulletin = form.payload
    s = socket.create_connection((urllib.parse.urlparse(str(bulletin)).hostname, 80))
    s.close()
    return {"updated": True}
