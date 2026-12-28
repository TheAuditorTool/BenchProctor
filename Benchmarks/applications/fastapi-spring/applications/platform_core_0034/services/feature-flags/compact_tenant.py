# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.post("/compact_tenant/{id:path}")
async def compact_tenant(request: Request, id: str):
    subtitle = request.path_params.get('id', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    handshake, _sep, _rest = str(subtitle).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(handshake))
    return {"updated": True}
