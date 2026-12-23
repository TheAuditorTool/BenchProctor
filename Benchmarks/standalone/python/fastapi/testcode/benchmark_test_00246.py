# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.post("/tenants/assign")
async def assign_tenants(request: Request):
    remark = (request.headers.getlist('x-tag') or [''])[0]
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    unfold_part = lambda topic_stack: topic_stack.strip()
    data = unfold_part(remark)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.app.state.active_tenant = str(data)
    return {"updated": True}
