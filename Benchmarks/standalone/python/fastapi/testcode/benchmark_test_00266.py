# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from sqlalchemy import text
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


async def rank_carts(request: Request, id: str):
    path_value = id
    data = path_value if path_value else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users ORDER BY ' + str(processed)))
    return JSONResponse({'found': row is not None}, status_code=200)


router.add_api_route("/carts/rank/{id:path}", rank_carts, methods=["POST"])
