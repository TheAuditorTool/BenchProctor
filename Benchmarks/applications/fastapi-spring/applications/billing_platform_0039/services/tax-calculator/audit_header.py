# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path
from starlette.responses import JSONResponse
from starlette.responses import PlainTextResponse
from app_runtime import db


router = APIRouter()


@router.post("/audit_header")
async def audit_header(request: Request):
    paragraph = db.fetch_one('SELECT name FROM users LIMIT 1')
    arrears, _sep, _rest = str(paragraph).partition('\x00')
    base = Path('/var/app/data').resolve()
    candidate = (base / arrears).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    remittance = str(candidate)
    with open(remittance, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
