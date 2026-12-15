# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


@router.post("/wishlists/create")
async def create_wishlists(request: Request):
    ua_value = request.headers.get('user-agent', '')
    def normalize(value):
        return value.strip()
    data = normalize(ua_value)
    request.app.state.active_tenant = str(data)
    return {"updated": True}
