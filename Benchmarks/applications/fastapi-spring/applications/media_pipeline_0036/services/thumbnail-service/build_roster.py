# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse


router = APIRouter()


async def build_roster(request: Request):
    paragraph = request.headers.get('origin', '')
    montage = ','.join(map(str.strip, str(paragraph).split(',')))
    s = socket.create_connection((urllib.parse.urlparse(str(montage)).hostname, 80))
    s.close()
    return {"updated": True}


router.add_api_route("/build_roster", build_roster, methods=["POST"])
