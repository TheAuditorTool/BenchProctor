# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/cancel")
async def cancel_warehouses(request: Request):
    requested = request.query_params.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['channel'] = requested
    entry = request.headers.get('x-forwarded-host', '')
    data, segment_unit, excerpt = str(entry).partition('\x00')
    return FileResponse('/var/app/data/' + str(data))
