# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/archive_snapshot")
async def archive_snapshot(request: Request):
    subtitle = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    strip_value = lambda v: v.strip()
    persona = strip_value(subtitle)
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    excerpt = persona
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(excerpt))
    return {"updated": True}
