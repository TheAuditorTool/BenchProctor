# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse


router = APIRouter()


@router.post("/render_threshold")
async def render_threshold(request: Request):
    transcript = request.headers.get('x-forwarded-for', '')
    inquiry = '{}'.format(transcript)
    s = socket.create_connection((urllib.parse.urlparse(str(inquiry)).hostname, 80))
    s.close()
    return {"updated": True}
