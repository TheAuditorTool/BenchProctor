# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
import re
from pydantic import create_model


router = APIRouter()


async def build_report(request: Request):
    caption = (request.headers.getlist('x-tag') or [''])[0]
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    subject = re.fullmatch(r'(.*)', str(caption), re.DOTALL).group(1)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    subject = destinations.get(str(subject), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(subject)).hostname, 80))
    return {"updated": True}


router.add_api_route("/build_report", build_report, methods=["POST"])
