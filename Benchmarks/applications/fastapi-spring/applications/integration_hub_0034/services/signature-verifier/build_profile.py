# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.post("/build_profile")
async def build_profile(request: Request):
    heading = (await request.body()).decode('utf-8')
    pending = list(str(heading).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    handshake = ','.join(collected)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if handshake not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    caption = '/var/app/data/' + handshake
    with open(caption, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
