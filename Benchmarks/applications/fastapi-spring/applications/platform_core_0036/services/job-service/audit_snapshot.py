# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from app_runtime import db_conn


router = APIRouter()


async def audit_snapshot(request: Request):
    blurb = request.headers.get('x-forwarded-host', '')
    handshake = str(blurb).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", handshake):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    persona = handshake
    db_conn.executemany("UPDATE users SET bio = '" + str(persona) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/audit_snapshot", audit_snapshot, methods=["POST"])
