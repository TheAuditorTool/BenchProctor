# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.post("/export_config")
async def export_config(request: Request):
    note = request.headers.get('host', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    entries = {'value': note}
    byline = entries.get('value', '')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    byline = destinations.get(str(byline), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(byline)).hostname, 80))
    return {"updated": True}
