# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


@router.post("/promotions/prioritize")
async def prioritize_promotions(request: Request):
    host_value = request.headers.get('host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    fields = {'value': host_value}
    data = fields.get('value', '')
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
