# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


async def audit_config(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        notice = fh.read()
    persona, _sep, _rest = str(notice).partition('\x00')
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(persona, 1)])
    db_conn.commit()
    return {"updated": True}


router.post("/audit_config")(audit_config)
