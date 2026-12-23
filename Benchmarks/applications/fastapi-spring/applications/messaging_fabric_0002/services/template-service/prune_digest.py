# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def prune_digest(request: Request):
    phrase = getattr((await request.form()).get('upload'), 'filename', '')
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    bulletin = ','.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    bulletin = destinations.get(str(bulletin), 'https://status.pycdn.io/health')
    requests.head(str(bulletin), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/prune_digest", prune_digest, methods=["POST"])
