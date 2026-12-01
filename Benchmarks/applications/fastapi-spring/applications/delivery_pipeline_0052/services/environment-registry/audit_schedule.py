# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.post("/audit_schedule")
async def audit_schedule(request: Request):
    synopsis = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    citation = '{}'.format(synopsis)
    if not re.fullmatch("^(asc|desc|name|created)$", str(citation)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    preface = citation
    os.unlink('/var/app/data/' + str(preface))
    return {"updated": True}
