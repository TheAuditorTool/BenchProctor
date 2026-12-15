# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/format_window")
async def format_window(request: Request):
    excerpt = (request.headers.getlist('x-tag') or [''])[0]
    parts = str(excerpt).split(',')
    persona = ' '.join(parts)
    if persona not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    wording = persona
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(wording))
    return {"updated": True}
