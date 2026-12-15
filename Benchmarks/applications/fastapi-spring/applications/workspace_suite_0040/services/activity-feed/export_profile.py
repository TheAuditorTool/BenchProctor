# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import requests


router = APIRouter()


@router.post("/export_profile")
async def export_profile(request: Request):
    snippet = (await request.body()).decode('utf-8')
    note = json.loads(snippet).get('value', '')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    citation = destinations.get(str(note), 'https://status.pycdn.io/health')
    requests.get(str(citation), allow_redirects=False)
    return {"updated": True}
