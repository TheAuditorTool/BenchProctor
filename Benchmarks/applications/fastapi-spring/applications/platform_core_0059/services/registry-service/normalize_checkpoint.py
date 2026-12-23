# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import html


router = APIRouter()


@router.post("/normalize_checkpoint")
async def normalize_checkpoint(request: Request):
    summary = request.query_params.get('id', '')
    strip_value = lambda v: v.strip()
    handshake = strip_value(summary)
    handshake = html.escape(handshake)
    return StreamingResponse(iter(['<div>' + str(handshake) + '</div>']), media_type='text/html')
