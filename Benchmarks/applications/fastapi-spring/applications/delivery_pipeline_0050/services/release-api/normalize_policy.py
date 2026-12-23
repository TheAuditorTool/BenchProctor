# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.api_route("/normalize_policy", methods=["POST"])
async def normalize_policy(request: Request):
    headline = (await request.body()).decode('utf-8')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    parts = str(headline).split(',')
    blurb = ' '.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    blurb = destinations.get(str(blurb), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(blurb)).hostname, 80))
    s.close()
    return {"updated": True}
