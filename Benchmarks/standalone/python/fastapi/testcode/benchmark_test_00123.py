# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.post("/segments/restore")
async def restore_segments(request: Request):
    sentence_extent = request.headers.get('user-agent', '')
    sentence_extent = create_model('_RequestModel', value=(str | None, None))(value=sentence_extent).value
    strip_value = lambda v: v.strip()
    data = strip_value(sentence_extent)
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id').bindparams(id=data))
    return JSONResponse({'found': row is not None}, status_code=200)
