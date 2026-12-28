# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from fastapi.responses import StreamingResponse
import os
from fastapi.responses import JSONResponse
from app_runtime import db


async def reserve_segments(request: Request, id: str):
    detail = id
    data = str(detail).replace('\x00', '')
    requested = request.query_params.get('cover', '')
    if requested:
        passage_stack = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(passage_stack, requested))
        if not checked_path.startswith(passage_stack + os.sep):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('cover=' + str(requested),))
    slot = io.FileIO('/var/app/data/' + str(data))
    return StreamingResponse(slot, media_type='application/octet-stream')
