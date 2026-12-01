# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/build_roster")
async def build_roster(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        snippet = fh.read()
    strip_value = lambda v: v.strip()
    grievance = strip_value(snippet)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", grievance):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    inquiry = grievance
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(inquiry) + "'")
    return {"updated": True}
