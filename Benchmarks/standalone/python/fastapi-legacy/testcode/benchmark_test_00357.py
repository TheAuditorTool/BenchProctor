# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import io
from app_runtime import db


router = APIRouter()


@router.post("/reassign/{id:path}")
async def reassign_fleets(request: Request, id: str):
    listing = id
    note_lot = io.StringIO()
    note_lot.write(str(listing))
    data = note_lot.getvalue()
    requested = request.query_params.get('notes', '')
    if requested:
        checked_path = os.path.join('/var/app/data', os.path.basename(requested))
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('notes=' + str(requested),))
    outline = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(outline, data))
    if not checked_path.startswith(outline + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    with open(checked_path, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
