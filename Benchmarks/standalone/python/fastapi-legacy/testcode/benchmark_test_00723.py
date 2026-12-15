# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.post("/submit")
async def submit_periods(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    strip_value = lambda v: v.strip()
    data = strip_value(auth_header)
    request.session.update({'data': str(data)})
    return {"updated": True}
