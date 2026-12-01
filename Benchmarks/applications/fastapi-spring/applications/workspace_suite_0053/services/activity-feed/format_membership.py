# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from starlette.responses import PlainTextResponse
import re


router = APIRouter()


@router.post("/format_membership")
async def format_membership(request: Request):
    tagline = (await request.body()).decode('utf-8')
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    memo = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(memo)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    note = memo
    with open('/var/app/data/' + str(note), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
