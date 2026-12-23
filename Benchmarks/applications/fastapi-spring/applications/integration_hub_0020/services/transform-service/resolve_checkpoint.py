# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def resolve_checkpoint(request: Request):
    note = (await request.json()).get('payload', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    if note:
        handshake = note
    else:
        handshake = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", handshake):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return StreamingResponse(iter(['<div>' + str(handshake) + '</div>']), media_type='text/html')


router.post("/resolve_checkpoint")(resolve_checkpoint)
