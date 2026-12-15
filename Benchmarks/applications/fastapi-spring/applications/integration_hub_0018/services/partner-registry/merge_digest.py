# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def merge_digest(request: Request):
    note = (await request.form()).get('field', '')
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(note)
    handshake = collected
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    blurb = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    requests.head(str(blurb), allow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/merge_digest")(merge_digest)
