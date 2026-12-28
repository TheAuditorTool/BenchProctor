# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


@router.post("/reconcile")
async def reconcile_listings(request: Request):
    section = request.headers.get('host', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = '%s' % str(section)
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as card_batch:
        card_batch.get('/health')
    return {"updated": True}
