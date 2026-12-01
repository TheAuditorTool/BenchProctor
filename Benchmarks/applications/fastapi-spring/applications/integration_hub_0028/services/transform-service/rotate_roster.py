# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse


router = APIRouter()


@router.post("/rotate_roster")
async def rotate_roster(request: Request):
    memo = request.query_params.get('id', '')
    parts = str(memo).split(',')
    handshake = ' '.join(parts)
    return StreamingResponse(iter(['<div>' + str(handshake) + '</div>']), media_type='text/html')
