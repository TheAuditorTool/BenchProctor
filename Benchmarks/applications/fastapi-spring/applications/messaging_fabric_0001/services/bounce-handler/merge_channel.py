# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import bleach


router = APIRouter()


@router.post("/merge_channel")
async def merge_channel(request: Request):
    footnote = request.headers.get('x-forwarded-for', '')
    if footnote:
        bulletin = footnote
    else:
        bulletin = ''
    paragraph = bleach.clean(bulletin)
    return StreamingResponse(iter(['<div>' + str(paragraph) + '</div>']), media_type='text/html')
