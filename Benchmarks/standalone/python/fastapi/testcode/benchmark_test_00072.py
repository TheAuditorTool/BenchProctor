# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/allocations/close")
async def close_allocations(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    data, _sep, _rest = str(cookie_value).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    shutil.copy('/var/app/data/' + str(processed), '/var/app/exports/')
    return {"updated": True}
