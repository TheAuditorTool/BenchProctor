# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from app_runtime import db_conn


router = APIRouter()


async def export_carrier(request: Request):
    phrase = request.headers.get('referer', '')
    parcel = phrase if phrase else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", parcel):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    consignment = parcel
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(consignment) + "'")
    return {"updated": True}


router.post("/export_carrier")(export_carrier)
