# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/fetch_webhook")
async def fetch_webhook(request: Request):
    synopsis = getattr((await request.form()).get('doc'), 'filename', '')
    entries = {'value': synopsis}
    handshake = entries.get('value', '')
    base_dir = '/var/app/data'
    note = os.path.realpath(os.path.join(base_dir, handshake))
    if not note.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    stream = io.FileIO(note)
    return StreamingResponse(stream, media_type='application/octet-stream')
