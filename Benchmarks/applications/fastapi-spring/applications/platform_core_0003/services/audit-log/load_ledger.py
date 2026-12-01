# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


@router.post("/load_ledger")
async def load_ledger(request: Request):
    excerpt = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    parts = []
    for token in str(excerpt).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    requests.get(str(persona), allow_redirects=False)
    return {"updated": True}
