# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/merge_receipt")
async def merge_receipt(request: Request):
    memo = request.headers.get('x-forwarded-for', '')
    strip_value = lambda v: v.strip()
    bulletin = strip_value(memo)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", bulletin):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    passage = bulletin
    return HTMLResponse('<div>' + str(passage) + '</div>')
