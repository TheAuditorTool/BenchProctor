# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.api_route("/deposits/show", methods=["POST"])
async def show_deposits(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    data = bytes.fromhex(cookie_value).decode('utf-8', 'ignore')
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id').bindparams(id=data))
    return JSONResponse({'found': row is not None}, status_code=200)
