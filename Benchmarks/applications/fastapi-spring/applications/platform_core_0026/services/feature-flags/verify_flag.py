# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/verify_flag", methods=["POST"])
async def verify_flag(request: Request):
    note = request.headers.get('referer', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    kind = 'json' if str(note).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            persona = str(note).strip()
        case _:
            persona = str(note)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if persona not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    handshake = '/var/app/data/' + persona
    os.replace('/var/app/uploads/incoming.tmp', handshake)
    return {"updated": True}
