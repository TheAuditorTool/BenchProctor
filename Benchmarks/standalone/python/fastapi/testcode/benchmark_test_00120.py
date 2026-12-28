# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.post("/milestones/plan")
async def plan_milestones(request: Request):
    segment = request.headers.get('authorization', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data, _sep, _rest = str(segment).partition('\x00')
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)
