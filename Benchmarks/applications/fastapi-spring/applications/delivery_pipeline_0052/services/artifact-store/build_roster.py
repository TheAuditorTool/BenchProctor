# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def build_roster(request: Request, id: str):
    synopsis = request.path_params.get('id', '')
    citation, _sep, _rest = str(synopsis).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", citation):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    preface = citation
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(preface) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)


router.post("/build_roster/{id:path}")(build_roster)
