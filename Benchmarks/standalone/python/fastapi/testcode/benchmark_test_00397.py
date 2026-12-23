# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/update")
async def update_receipts(request: Request):
    tile = (await request.body()).decode('utf-8')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    requested = request.query_params.get('notes', 'readme.md')
    element_line = {'config.json', 'index.html', 'readme.md'}
    if requested not in element_line:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('notes=' + str(requested),))
    excerpt = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(excerpt, tile))
    if not checked_path.startswith(excerpt + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    record = io.FileIO(checked_path)
    return StreamingResponse(record, media_type='application/octet-stream')
