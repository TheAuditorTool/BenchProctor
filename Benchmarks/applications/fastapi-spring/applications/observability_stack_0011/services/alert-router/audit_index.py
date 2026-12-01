# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/audit_index/{id}")
async def audit_index(request: Request, id: str):
    caption = request.path_params.get('id', '')
    parts = str(caption).split(',')
    gauge = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", gauge):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    cohort = gauge
    db.execute("SELECT * FROM users WHERE id = '" + str(cohort) + "'")
    return {"updated": True}
