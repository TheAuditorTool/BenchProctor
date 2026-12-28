# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx


router = APIRouter()


@router.post("/load_snapshot")
async def load_snapshot(request: Request):
    caption = request.query_params.get('id', '')
    consignment = ' '.join(str(caption).split())
    httpx.request('GET', str(consignment), follow_redirects=False, timeout=5)
    return {"updated": True}
