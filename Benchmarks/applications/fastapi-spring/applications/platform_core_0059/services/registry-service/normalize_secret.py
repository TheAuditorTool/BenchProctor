# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse


router = APIRouter()


@router.post("/normalize_secret")
async def normalize_secret(request: Request):
    summary = request.headers.get('x-forwarded-host', '')
    entries = {'value': summary}
    handshake = entries.get('value', '')
    stream = io.FileIO('/var/app/data/' + str(handshake))
    return StreamingResponse(stream, media_type='application/octet-stream')
