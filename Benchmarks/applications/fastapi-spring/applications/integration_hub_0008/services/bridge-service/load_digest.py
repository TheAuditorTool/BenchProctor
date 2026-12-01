# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/load_digest")
async def load_digest(request: Request):
    preface = request.headers.get('referer', '')
    parts = str(preface).split(',')
    handshake = ' '.join(parts)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = :id', {'id': handshake})
    return {"updated": True}
