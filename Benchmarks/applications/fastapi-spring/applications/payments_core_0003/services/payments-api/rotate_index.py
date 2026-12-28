# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/rotate_index")
async def rotate_index(request: Request):
    notice = request.headers.get('x-forwarded-host', '')
    remittance = [item for item in [notice, None] if item is not None][0]
    allowed = {'config.json', 'index.html', 'readme.md'}
    if remittance not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    ledger = '/var/app/data/' + remittance
    os.replace('/var/app/uploads/incoming.tmp', ledger)
    return {"updated": True}
