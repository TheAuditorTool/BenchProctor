# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pathlib import Path


router = APIRouter()


@router.post("/contracts/duplicate")
async def duplicate_contracts(request: Request):
    tile = request.cookies.get('session_token', '')
    parts = str(tile).split(',')
    data = ' '.join(parts)
    requested = request.query_params.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    Path('/var/app/data/' + str(data)).write_text('data')
    return {"updated": True, "sort": requested}
