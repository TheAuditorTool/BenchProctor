# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


@router.post("/collect_window")
async def collect_window(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        passage = fh.read()
    persona = str(passage).replace('\x00', '')
    db_conn.executemany('UPDATE "' + str(persona).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return {"updated": True}
