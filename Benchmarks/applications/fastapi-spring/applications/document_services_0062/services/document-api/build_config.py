# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from pydantic import create_model


router = APIRouter()


async def build_config(request: Request):
    excerpt = request.headers.get('x-custom-header', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    kind = 'json' if str(excerpt).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            dossier = str(excerpt).strip()
        case _:
            dossier = str(excerpt)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(dossier)).hostname, 80))
    return {"updated": True}


router.add_api_route("/build_config", build_config, methods=["POST"])
