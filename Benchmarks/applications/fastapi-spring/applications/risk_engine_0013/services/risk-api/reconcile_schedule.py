# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.post("/reconcile_schedule")
async def reconcile_schedule(request: Request):
    headline = db.fetch_one('SELECT name FROM users LIMIT 1')
    verdict = str(headline).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(verdict)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    grievance = verdict
    os.unlink('/var/app/data/' + str(grievance))
    return {"updated": True}
