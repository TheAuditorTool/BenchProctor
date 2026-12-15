# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.post("/annotate_alert")
async def annotate_alert(request: Request):
    tagline = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    gauge = [item for item in [tagline, None] if item is not None][0]
    if not re.fullmatch("^(asc|desc|name|created)$", str(gauge)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    cohort = gauge
    return FileResponse('/var/app/data/' + str(cohort))
