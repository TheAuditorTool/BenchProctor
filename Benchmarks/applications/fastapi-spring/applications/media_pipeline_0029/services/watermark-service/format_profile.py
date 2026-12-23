# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def format_profile(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        phrase = fh.read()
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(phrase) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)


router.add_api_route("/format_profile", format_profile, methods=["POST"])
