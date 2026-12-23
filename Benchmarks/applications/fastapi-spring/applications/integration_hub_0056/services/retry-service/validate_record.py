# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db_conn


router = APIRouter()


async def validate_record(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        blurb = fh.read()
    strip_value = lambda v: v.strip()
    handshake = strip_value(blurb)
    try:
        handshake = int(handshake)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(handshake))
    return {"updated": True}


router.post("/validate_record")(validate_record)
