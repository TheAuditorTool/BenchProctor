# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/cancel")
async def cancel_surveys(request: Request):
    requested = request.query_params.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    item = request.cookies.get('session_token', '')
    data = item if item else 'default'
    os.system('echo ' + str(data))
    return {"updated": True, "direction": requested}
