# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.post("/merge")
async def merge_milestones(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    data = ' '.join(str(header_value).split())
    request.app.state.active_tenant = str(data)
    return {"updated": True}
