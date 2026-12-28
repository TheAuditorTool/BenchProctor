# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def format_batch(request: Request):
    tagline = (await request.form()).get('field', '')
    parts = str(tagline).split(',')
    rendition = ' '.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(rendition), 'https://status.pycdn.io/health')
    requests.head(str(rendition), allow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/format_batch")(format_batch)
