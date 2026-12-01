# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import re
from pathlib import Path


router = APIRouter()


@router.post("/reconcile_window")
async def reconcile_window(request: Request):
    tagline = (await request.json()).get('payload', '')
    ledger = f'{tagline!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(ledger)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    disbursement = ledger
    Path('/var/app/data/' + str(disbursement)).write_text('data')
    return {"updated": True}
