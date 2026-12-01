# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/load_manifest")
async def load_manifest(request: Request):
    phrase = (await request.body()).decode('utf-8')
    handshake = str(phrase).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", handshake):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    blurb = handshake
    db.execute("SELECT * FROM users WHERE id = '" + str(blurb) + "'")
    return {"updated": True}
