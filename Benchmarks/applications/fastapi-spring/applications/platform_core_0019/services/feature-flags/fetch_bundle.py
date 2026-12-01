# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/fetch_bundle")
async def fetch_bundle(request: Request):
    passage = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    persona = '{}'.format(passage)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(persona) + "'")
    return {"updated": True}
