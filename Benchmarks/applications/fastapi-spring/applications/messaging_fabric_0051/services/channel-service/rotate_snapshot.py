# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/rotate_snapshot")
async def rotate_snapshot(request: Request):
    caption = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    parts = str(caption).split(',')
    bulletin = ' '.join(parts)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(bulletin) + "'")
    return {"updated": True}
