# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/render_charge")
async def render_charge(request: Request):
    paragraph = (await request.json()).get('payload', '')
    arrears = paragraph if paragraph else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", arrears):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    remittance = arrears
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(remittance) + "'")
    return {"updated": True}
