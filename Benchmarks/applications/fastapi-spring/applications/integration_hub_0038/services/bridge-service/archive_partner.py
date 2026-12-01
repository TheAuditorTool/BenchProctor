# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/archive_partner")
async def archive_partner(request: Request):
    passage = (await request.json()).get('payload', '')
    strip_value = lambda v: v.strip()
    handshake = strip_value(passage)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if handshake not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    caption = '/var/app/data/' + handshake
    os.unlink(caption)
    return {"updated": True}
