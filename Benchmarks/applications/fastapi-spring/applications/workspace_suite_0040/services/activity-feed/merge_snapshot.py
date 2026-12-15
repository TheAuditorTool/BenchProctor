# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


@router.post("/merge_snapshot")
async def merge_snapshot(request: Request):
    snippet = request.headers.get('host', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    note = ','.join(map(str.strip, str(snippet).split(',')))
    with httpx.Client(base_url=str(note), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
