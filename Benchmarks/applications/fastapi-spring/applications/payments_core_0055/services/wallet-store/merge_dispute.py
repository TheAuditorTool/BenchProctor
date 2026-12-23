# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

router = APIRouter()


@router.post("/merge_dispute")
async def merge_dispute(request: Request):
    remark = request.headers.get('x-custom-header', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    ctx = RequestContext(remark, source='form')
    remittance = ctx.payload
    httpx.request('GET', str(remittance), follow_redirects=False, timeout=5)
    return {"updated": True}
