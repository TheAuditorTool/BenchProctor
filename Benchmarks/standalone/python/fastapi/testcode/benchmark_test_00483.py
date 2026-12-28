# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/bookings/lock", methods=["POST"])
async def lock_bookings(request: Request):
    row = request.headers.get('authorization', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    parts = str(row).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}
