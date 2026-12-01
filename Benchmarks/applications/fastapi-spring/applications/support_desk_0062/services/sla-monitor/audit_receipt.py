# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse


router = APIRouter()


@router.post("/audit_receipt")
async def audit_receipt(request: Request):
    blurb = request.query_params.get('id', '')
    inquiry = '{}'.format(blurb)
    return StreamingResponse(iter(['<div>' + str(inquiry) + '</div>']), media_type='text/html')
