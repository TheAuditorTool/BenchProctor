# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/publish_profile")
async def publish_profile(request: Request):
    quotation = (await request.body()).decode('utf-8')
    parts = str(quotation).split(',')
    montage = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(montage)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    rendition = montage
    return HTMLResponse('<div>' + str(rendition) + '</div>')
