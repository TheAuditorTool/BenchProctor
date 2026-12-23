# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse


router = APIRouter()


@router.post("/lots/transfer")
async def transfer_lots(request: Request):
    panel = request.cookies.get('session_token', '')
    parts = []
    for token in str(panel).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
