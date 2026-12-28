# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/hold")
async def hold_seasons(request: Request):
    caption = (request.headers.getlist('x-tag') or [''])[0]
    data = ' '.join(str(caption).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.system('echo ' + str(data))
    return {"updated": True}
