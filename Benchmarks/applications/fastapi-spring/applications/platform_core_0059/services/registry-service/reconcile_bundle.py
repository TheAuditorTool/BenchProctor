# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.post("/reconcile_bundle")
async def reconcile_bundle(request: Request):
    summary = (await request.body()).decode('utf-8')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    strip_value = lambda v: v.strip()
    handshake = strip_value(summary)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    handshake = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(handshake)).hostname, 80))
    s.close()
    return {"updated": True}
