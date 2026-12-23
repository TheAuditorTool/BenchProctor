# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


@router.post("/archive")
async def archive_contacts(request: Request):
    sheet = getattr((await request.form()).get('upload'), 'filename', '')
    strip_value = lambda v: v.strip()
    data = strip_value(sheet)
    request.app.state.active_tenant = str(data)
    return {"updated": True}
