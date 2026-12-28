# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def resolve_webhook(request: Request, id: str):
    heading = request.path_params.get('id', '')
    handshake, _sep, _rest = str(heading).partition('\x00')
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = :id', {'id': handshake})
    return {"updated": True}


router.post("/resolve_webhook/{id:path}")(resolve_webhook)
