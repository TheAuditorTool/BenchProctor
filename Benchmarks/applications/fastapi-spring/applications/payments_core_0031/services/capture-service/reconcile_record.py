# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/reconcile_record", methods=["POST"])
async def reconcile_record(request: Request):
    notice = (request.headers.getlist('x-tag') or [''])[0]
    if notice:
        disbursement = notice
    else:
        disbursement = ''
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", disbursement):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(disbursement) + "'")
    return {"updated": True}
