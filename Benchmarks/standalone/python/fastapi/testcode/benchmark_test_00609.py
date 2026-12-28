# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/list")
async def list_accounts(request: Request):
    caption = (request.headers.getlist('x-tag') or [''])[0]
    requested = request.query_params.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('locale=' + str(requested),))
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', caption)
    return {"updated": True}
