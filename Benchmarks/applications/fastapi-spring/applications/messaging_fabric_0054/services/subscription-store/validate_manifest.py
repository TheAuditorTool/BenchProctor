# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.post("/validate_manifest")
async def validate_manifest(request: Request):
    subtitle = request.headers.get('user-agent', '')
    strip_value = lambda v: v.strip()
    bulletin = strip_value(subtitle)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", bulletin):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    transcript = bulletin
    with open('/var/app/data/' + str(transcript), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
