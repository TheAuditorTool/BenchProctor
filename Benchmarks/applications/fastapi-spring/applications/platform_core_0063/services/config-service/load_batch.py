# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import re
from pathlib import Path
from app_runtime import db


router = APIRouter()


@router.post("/load_batch")
async def load_batch(request: Request):
    subtitle = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    parts = []
    for token in str(subtitle).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    handshake = persona
    Path('/var/app/data/' + str(handshake)).write_text('data')
    return {"updated": True}
