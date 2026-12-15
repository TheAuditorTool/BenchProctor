# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


@router.post("/rate")
async def rate_menus(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    with httpx.Client(base_url=str(header_value), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
