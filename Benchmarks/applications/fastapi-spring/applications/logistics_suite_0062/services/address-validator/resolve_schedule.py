# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse


router = APIRouter()


async def resolve_schedule(request: Request):
    tagline = request.cookies.get('session_token', '')
    def normalize(value):
        return value.strip()
    parcel = normalize(tagline)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(parcel)).hostname, 80))
    return {"updated": True}


router.add_api_route("/resolve_schedule", resolve_schedule, methods=["POST"])
