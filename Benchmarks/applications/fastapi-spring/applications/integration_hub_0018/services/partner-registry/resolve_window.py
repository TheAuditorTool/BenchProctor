# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


async def resolve_window(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        note = fh.read()
    strip_value = lambda v: v.strip()
    handshake = strip_value(note)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(handshake) + "'")
    return {"updated": True}


router.post("/resolve_window")(resolve_window)
