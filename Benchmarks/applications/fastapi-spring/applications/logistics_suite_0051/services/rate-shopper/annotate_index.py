# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/annotate_index")
async def annotate_index(request: Request):
    caption = (request.headers.getlist('x-tag') or [''])[0]
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    try:
        consignment = json.loads(caption).get('value', caption)
    except (json.JSONDecodeError, AttributeError):
        consignment = caption
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    consignment = destinations.get(str(consignment), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(consignment)).hostname, 80))
    return {"updated": True}
