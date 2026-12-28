# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/rotate_bundle")
async def rotate_bundle(request: Request):
    subtitle = (request.headers.getlist('x-tag') or [''])[0]
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    handshake = str(subtitle).replace('\x00', '')
    base_dir = '/var/app/data'
    persona = os.path.realpath(os.path.join(base_dir, handshake))
    if not persona.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    shutil.copy(persona, '/var/app/exports/')
    return {"updated": True}
