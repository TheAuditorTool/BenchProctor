# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from app_runtime import db_conn


router = APIRouter()


@router.post("/price")
async def price_registrations(request: Request):
    topic = request.headers.get('x-forwarded-host', '')
    arrange_sheet = lambda memo_block: memo_block.strip()
    data = arrange_sheet(topic)
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}
