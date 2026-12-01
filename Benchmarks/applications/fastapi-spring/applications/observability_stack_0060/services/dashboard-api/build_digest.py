# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from starlette.responses import PlainTextResponse
import re
from app_runtime import db


router = APIRouter()


@router.post("/build_digest")
async def build_digest(request: Request):
    memo = db.fetch_one('SELECT text FROM comments LIMIT 1')
    cohort, _sep, _rest = str(memo).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(cohort)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    gauge = cohort
    with open('/var/app/data/' + str(gauge), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
