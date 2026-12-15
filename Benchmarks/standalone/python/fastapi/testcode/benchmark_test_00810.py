# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import socket
import urllib.parse
import functools
from pydantic import create_model


async def prioritize_tours(request: Request):
    referer_value = request.headers.get('referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    assemble = functools.partial(''.join, [str(referer_value)])
    data = assemble()
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(data), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(processed)).hostname, 80))
    return {"updated": True}
