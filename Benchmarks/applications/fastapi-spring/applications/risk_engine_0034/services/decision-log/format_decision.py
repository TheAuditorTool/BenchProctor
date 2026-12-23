# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/format_decision")
async def format_decision(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        paragraph = fh.read()
    verdict = '{}'.format(paragraph)
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(verdict) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)
