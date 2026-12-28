# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from sqlalchemy import text
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/validate_asset")
async def validate_asset(request: Request):
    remark = ((await request.form()).getlist('tags') or [''])[0]
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    montage = str(remark).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", montage):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(montage) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)
