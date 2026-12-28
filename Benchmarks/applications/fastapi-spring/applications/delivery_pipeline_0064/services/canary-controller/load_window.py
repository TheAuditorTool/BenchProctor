# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse


router = APIRouter()


async def load_window(request: Request):
    citation = getattr((await request.form()).get('doc'), 'filename', '')
    options = {'value': '', 'mode': 'plain'} | {'value': citation}
    memo = options['value']
    allowed = {'config.json', 'index.html', 'readme.md'}
    if memo not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subtitle = '/var/app/data/' + memo
    os.replace('/var/app/uploads/incoming.tmp', subtitle)
    return {"updated": True}


router.post("/load_window")(load_window)
