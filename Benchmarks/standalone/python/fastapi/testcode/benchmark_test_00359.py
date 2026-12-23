# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import os
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/rate")
async def rate_positions(request: Request):
    requested = request.query_params.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['channel'] = requested
    paragraph = request.headers.get('x-forwarded-host', '')
    data, clause_page, clause = str(paragraph).partition('\x00')
    excerpt = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(excerpt, data))
    if not checked_path.startswith(excerpt + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return FileResponse(checked_path)
