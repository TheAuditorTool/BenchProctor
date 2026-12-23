# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def load_report(request: Request):
    phrase = (request.headers.getlist('x-tag') or [''])[0]
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", montage):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(montage) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)


router.add_api_route("/load_report", load_report, methods=["POST"])
