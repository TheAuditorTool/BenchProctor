# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import json


router = APIRouter()


async def publish_checkpoint(request: Request, id: str):
    headline = request.path_params.get('id', '')
    try:
        heading = json.loads(headline).get('value', headline)
    except (json.JSONDecodeError, AttributeError):
        heading = headline
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    footnote = destinations.get(str(heading), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(footnote), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}


router.add_api_route("/publish_checkpoint/{id:path}", publish_checkpoint, methods=["POST"])
