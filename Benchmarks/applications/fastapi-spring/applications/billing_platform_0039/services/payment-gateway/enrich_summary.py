# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/enrich_summary")
async def enrich_summary(request: Request):
    paragraph = request.headers.get('origin', '')
    arrears = ' '.join(str(paragraph).split())
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    arrears = destinations.get(str(arrears), 'https://status.pycdn.io/health')
    requests.head(str(arrears), allow_redirects=False, timeout=5)
    return {"updated": True}
