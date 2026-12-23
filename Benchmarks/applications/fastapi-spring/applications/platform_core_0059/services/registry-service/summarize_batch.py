# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/summarize_batch")
async def summarize_batch(request: Request):
    summary = request.headers.get('origin', '')
    parts = []
    for token in str(summary).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if handshake not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    persona = '/var/app/data/' + handshake
    stream = io.FileIO(persona)
    return StreamingResponse(stream, media_type='application/octet-stream')
