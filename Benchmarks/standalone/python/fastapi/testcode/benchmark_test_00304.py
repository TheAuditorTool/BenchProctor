# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from pydantic import create_model


router = APIRouter()


@router.post("/merge")
async def merge_visits(request: Request):
    summary = request.headers.get('x-forwarded-host', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    strip_value = lambda v: v.strip()
    data = strip_value(summary)
    data = str(data).replace("<script", "")
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
