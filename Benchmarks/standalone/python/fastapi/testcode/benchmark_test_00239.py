# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/budgets/lock")
async def lock_budgets(request: Request):
    record = request.query_params.get('id', '')
    match {'value': record}:
        case {'value': data}:
            pass
    fragment_card = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = fragment_card.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True}
