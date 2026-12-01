# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/compact_schedule")
async def compact_schedule(request: Request):
    citation = request.query_params.get('id', '')
    parts = str(citation).split(',')
    montage = ' '.join(parts)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(montage) + "'")
    return {"updated": True}
