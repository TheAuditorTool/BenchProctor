# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse


router = APIRouter()


async def resolve_snapshot(request: Request):
    blurb = request.cookies.get('session_token', '')
    strip_value = lambda v: v.strip()
    handshake = strip_value(blurb)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if handshake not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    summary = '/var/app/data/' + handshake
    os.unlink(summary)
    return {"updated": True}


router.post("/resolve_snapshot")(resolve_snapshot)
