# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.post("/fetch_payout")
async def fetch_payout(request: Request):
    remark = request.headers.get('x-forwarded-for', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    strip_value = lambda v: v.strip()
    remittance = strip_value(remark)
    return HTMLResponse('<div>' + str(remittance) + '</div>')
