# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/collect_bundle")
async def collect_bundle(request: Request):
    blurb = getattr((await request.form()).get('upload'), 'filename', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    handshake = '%s' % (blurb,)
    base = Path('/var/app/data').resolve()
    persona = (base / handshake).resolve()
    if base not in persona.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.replace('/var/app/uploads/incoming.tmp', persona)
    return {"updated": True}
