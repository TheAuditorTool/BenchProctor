# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import json


router = APIRouter()


async def resolve_batch(request: Request):
    headline = (await request.body()).decode('utf-8')
    try:
        heading = json.loads(headline).get('value', headline)
    except (json.JSONDecodeError, AttributeError):
        heading = headline
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    footnote = destinations.get(str(heading), 'https://status.pycdn.io/health')
    httpx.request('GET', str(footnote), follow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/resolve_batch", resolve_batch, methods=["POST"])
