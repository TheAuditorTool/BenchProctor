# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/resolve_snapshot")
async def resolve_snapshot(request: Request):
    subtitle = (await request.body()).decode('utf-8')
    if subtitle:
        persona = subtitle
    else:
        persona = ''
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    excerpt = destinations.get(str(persona), 'https://status.pycdn.io/health')
    requests.get(str(excerpt), allow_redirects=False)
    return {"updated": True}
