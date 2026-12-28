# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


@router.post("/merge_message")
async def merge_message(request: Request):
    headline = ((await request.form()).getlist('tags') or [''])[0]
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    parts = []
    for token in str(headline).split(','):
        parts.append(token.strip())
    bulletin = ','.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    bulletin = destinations.get(str(bulletin), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(bulletin), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
