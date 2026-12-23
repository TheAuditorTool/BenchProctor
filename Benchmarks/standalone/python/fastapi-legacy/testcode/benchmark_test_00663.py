# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


async def reassign_listings(request: Request):
    requested = request.query_params.get('locale', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    summary = request.headers.get('user-agent', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    data, paragraph_strip, section = str(summary).partition('\x00')
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return {"updated": True, "locale": requested}


router.add_api_route("/listings/reassign", reassign_listings, methods=["POST"])
