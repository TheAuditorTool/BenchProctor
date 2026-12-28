# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import db
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.api_route("/expenses/prioritize/{id:path}", methods=["POST"])
async def prioritize_expenses(request: Request, id: str):
    remark_piece = id
    data = str(remark_piece).replace('\x00', '')
    requested = request.query_params.get('offset', '0')
    try:
        requested = int(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('offset=' + str(requested),))
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)
