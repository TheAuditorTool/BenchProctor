# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.post("/collect_record")
async def collect_record(request: Request):
    memo = request.headers.get('authorization', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    parts = []
    for token in str(memo).split(','):
        parts.append(token.strip())
    verdict = ','.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    verdict = destinations.get(str(verdict), 'https://status.pycdn.io/health')
    requests.head(str(verdict), allow_redirects=False, timeout=5)
    return {"updated": True}
