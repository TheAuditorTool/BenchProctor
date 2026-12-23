# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse


router = APIRouter()


async def format_approval(request: Request):
    heading = request.headers.get('user-agent', '')
    kind = 'json' if str(heading).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            transcript = str(heading).strip()
        case _:
            transcript = str(heading)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if transcript not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    headline = '/var/app/data/' + transcript
    os.replace('/var/app/uploads/incoming.tmp', headline)
    return {"updated": True}


router.post("/format_approval")(format_approval)
