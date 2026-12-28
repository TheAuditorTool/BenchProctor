# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.post("/batches/finalize")
async def finalize_batches(request: Request):
    requested = request.query_params.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    element = request.cookies.get('session_token', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    data = ' '.join(str(element).split())
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return {"updated": True, "theme": requested}
