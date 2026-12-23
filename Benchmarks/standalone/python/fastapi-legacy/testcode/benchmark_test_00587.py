# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from sqlalchemy import text
from app_runtime import db
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


async def lock_expenses(request: Request, id: str):
    excerpt = id
    data = str(excerpt).replace('\x00', '')
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('sort=' + str(requested),))
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id'), {'id': data})
    return JSONResponse({'found': row is not None}, status_code=200)


router.add_api_route("/expenses/lock/{id:path}", lock_expenses, methods=["POST"])
