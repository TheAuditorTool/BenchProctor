# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse


router = APIRouter()


@router.post("/fetch_digest")
async def fetch_digest(request: Request):
    passage = request.headers.get('x-forwarded-for', '')
    handshake, _sep, _rest = str(passage).partition('\x00')
    return StreamingResponse(iter(['<div>' + str(handshake) + '</div>']), media_type='text/html')
