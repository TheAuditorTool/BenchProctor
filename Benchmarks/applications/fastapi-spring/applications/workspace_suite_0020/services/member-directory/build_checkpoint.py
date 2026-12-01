# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.post("/build_checkpoint")
async def build_checkpoint(request: Request):
    heading = request.headers.get('origin', '')
    excerpt = heading if heading else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", excerpt):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    snippet = excerpt
    with open('/var/app/data/' + str(snippet), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
