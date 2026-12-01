# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/audit_config")
async def audit_config(request: Request):
    note = db.fetch_one('SELECT text FROM comments LIMIT 1')
    ledger = '%s' % (note,)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if ledger not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    disbursement = '/var/app/data/' + ledger
    os.unlink(disbursement)
    return {"updated": True}
