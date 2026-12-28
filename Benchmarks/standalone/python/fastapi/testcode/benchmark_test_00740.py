# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


async def pause_vouchers(request: Request):
    requested = request.query_params.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tile = request.headers.get('referer', '')
    data = '{}'.format(tile)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return {"updated": True, "locale": requested}


router.add_api_route("/vouchers/pause", pause_vouchers, methods=["POST"])
