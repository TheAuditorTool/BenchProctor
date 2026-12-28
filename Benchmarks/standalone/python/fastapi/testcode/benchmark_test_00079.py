# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from fastapi.responses import StreamingResponse
import os
from fastapi.responses import JSONResponse
import re
from app_runtime import db


async def finalize_budgets(request: Request, id: str):
    posting = id
    data = str(posting).replace('\x00', '')
    requested = request.query_params.get('cover', '')
    if requested:
        panel_page = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(panel_page, requested))
        if not checked_path.startswith(panel_page + os.sep):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('cover=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    text = io.FileIO('/var/app/data/' + str(data))
    return StreamingResponse(text, media_type='application/octet-stream')
