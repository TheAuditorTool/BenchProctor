# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/prune_config")
async def prune_config(request: Request):
    transcript = os.environ.get('PLATFORM_INPUT_0006', '')
    handshake = '{}'.format(transcript)
    base = Path('/var/app/data').resolve()
    persona = (base / handshake).resolve()
    if base not in persona.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.replace('/var/app/uploads/incoming.tmp', persona)
    return {"updated": True}
