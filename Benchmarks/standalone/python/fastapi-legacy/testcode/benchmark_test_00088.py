# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/stores/transfer")
async def transfer_stores(request: Request):
    portion = request.headers.get('x-forwarded-host', '')
    data = f'{portion!s}'
    note_lot = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(note_lot, data))
    if not checked_path.startswith(note_lot + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return FileResponse(checked_path)
