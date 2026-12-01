# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse


router = APIRouter()


@router.post("/export_record")
async def export_record(request: Request):
    caption = (await request.body()).decode('utf-8')
    remittance, _sep, _rest = str(caption).partition('\x00')
    return StreamingResponse(iter(['<div>' + str(remittance) + '</div>']), media_type='text/html')
