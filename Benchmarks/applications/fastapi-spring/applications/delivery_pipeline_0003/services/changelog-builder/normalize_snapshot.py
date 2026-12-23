# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def normalize_snapshot(request: Request):
    with open('/tmp/data', 'r') as fh:
        caption = fh.read()
    headline = bytes.fromhex(caption).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(headline)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users ORDER BY ' + str(headline)))
    return JSONResponse({'found': row is not None}, status_code=200)


router.post("/normalize_snapshot")(normalize_snapshot)
