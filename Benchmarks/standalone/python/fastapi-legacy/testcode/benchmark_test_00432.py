# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from sqlalchemy import text
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.post("/close")
async def close_listings(request: Request):
    subject = request.headers.get('referer', '')
    data = subject if subject else 'default'
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users ORDER BY ' + str(data)))
    return JSONResponse({'found': row is not None}, status_code=200)
