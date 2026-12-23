# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx


router = APIRouter()


@router.post("/render_schedule")
async def render_schedule(request: Request):
    passage = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    heading = ','.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    heading = destinations.get(str(heading), 'https://status.pycdn.io/health')
    httpx.request('GET', str(heading), follow_redirects=False, timeout=5)
    return {"updated": True}
