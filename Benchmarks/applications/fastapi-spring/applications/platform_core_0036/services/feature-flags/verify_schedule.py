# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/verify_schedule")
async def verify_schedule(request: Request):
    blurb = request.headers.get('authorization', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    if blurb:
        handshake = blurb
    else:
        handshake = ''
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", handshake):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(handshake) + "'")
    return {"updated": True}
