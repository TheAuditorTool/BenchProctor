# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.post("/prune_digest")
async def prune_digest(request: Request):
    blurb = request.headers.get('authorization', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    parts = []
    for token in str(blurb).split(','):
        parts.append(token.strip())
    consignment = ','.join(parts)
    requests.post(str(consignment), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
