# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/load_checkpoint")
async def load_checkpoint(request: Request):
    headline = request.headers.get('x-custom-header', '')
    verdict = str(headline).replace('\x00', '')
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(verdict) + "'")
    return {"updated": True}
