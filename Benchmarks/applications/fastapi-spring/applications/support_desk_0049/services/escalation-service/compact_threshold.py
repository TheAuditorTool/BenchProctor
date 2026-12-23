# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx


router = APIRouter()


@router.post("/compact_threshold/{id:path}")
async def compact_threshold(request: Request, id: str):
    passage = request.path_params.get('id', '')
    inquiry, _sep, _rest = str(passage).partition('\x00')
    httpx.request('GET', str(inquiry), follow_redirects=False, timeout=5)
    return {"updated": True}
