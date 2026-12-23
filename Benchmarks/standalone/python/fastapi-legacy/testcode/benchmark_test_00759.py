# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.post("/price")
async def price_enrollments(request: Request):
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    if ua_value:
        data = ua_value
    else:
        data = ''
    return HTMLResponse('<div>' + str(data) + '</div>')
