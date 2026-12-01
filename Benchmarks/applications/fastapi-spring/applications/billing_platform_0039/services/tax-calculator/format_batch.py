# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse


router = APIRouter()


@router.post("/format_batch")
async def format_batch(request: Request):
    paragraph = request.headers.get('x-forwarded-for', '')
    arrears = '%s' % (paragraph,)
    return StreamingResponse(iter(['<div>' + str(arrears) + '</div>']), media_type='text/html')
