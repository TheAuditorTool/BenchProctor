# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.post("/prune_policy")
async def prune_policy(request: Request):
    excerpt = request.headers.get('authorization', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    parts = []
    for token in str(excerpt).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    wording = destinations.get(str(persona), 'https://status.pycdn.io/health')
    requests.head(str(wording), allow_redirects=False, timeout=5)
    return {"updated": True}
