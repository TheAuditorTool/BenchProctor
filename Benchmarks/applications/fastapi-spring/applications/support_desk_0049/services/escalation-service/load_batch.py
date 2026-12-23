# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/load_batch/{id:path}")
async def load_batch(request: Request, id: str):
    passage = request.path_params.get('id', '')
    pending = list(str(passage).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    inquiry = ','.join(collected)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    inquiry = destinations.get(str(inquiry), 'https://status.pycdn.io/health')
    requests.head(str(inquiry), allow_redirects=False, timeout=5)
    return {"updated": True}
