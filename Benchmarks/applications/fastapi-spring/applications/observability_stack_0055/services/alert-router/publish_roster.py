# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/publish_roster")
async def publish_roster(request: Request):
    notice = (await request.form()).get('field', '')
    parts = []
    for token in str(notice).split(','):
        parts.append(token.strip())
    gauge = ','.join(parts)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(gauge) + "'")
    return {"updated": True}
