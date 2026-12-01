# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from starlette.responses import HTMLResponse
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/summarize_digest")
async def summarize_digest(request: Request):
    snippet = request.cookies.get('session_token', '')
    arrears = base64.b64decode(snippet).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", arrears):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    remittance = arrears
    return HTMLResponse('<div>' + str(remittance) + '</div>')
