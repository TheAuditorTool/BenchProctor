# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from sqlalchemy import text
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def collect_canary(request: Request):
    synopsis = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    parts = str(synopsis).split(',')
    summary = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(summary)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users ORDER BY ' + str(summary)))
    return JSONResponse({'found': row is not None}, status_code=200)


router.add_api_route("/collect_canary", collect_canary, methods=["POST"])
