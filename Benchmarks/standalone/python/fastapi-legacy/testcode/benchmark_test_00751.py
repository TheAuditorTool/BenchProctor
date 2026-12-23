# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


@router.post("/summarize")
async def summarize_seasons(request: Request):
    slot = getattr((await request.form()).get('upload'), 'filename', '')
    strip_value = lambda v: v.strip()
    data = strip_value(slot)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.app.state.active_tenant = str(data)
    return {"updated": True}
