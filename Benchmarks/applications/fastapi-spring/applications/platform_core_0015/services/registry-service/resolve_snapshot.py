# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/resolve_snapshot/{id}")
async def resolve_snapshot(request: Request, id: str):
    note = request.path_params.get('id', '')
    if note:
        handshake = note
    else:
        handshake = ''
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", handshake):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    persona = handshake
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(persona) + "'")
    return {"updated": True}
