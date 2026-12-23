# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from sqlalchemy import text
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.api_route("/fleets/estimate", methods=["POST"])
async def estimate_fleets(request: Request):
    section = ((await request.form()).getlist('tags') or [''])[0]
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    strip_value = lambda v: v.strip()
    data = strip_value(section)
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)
