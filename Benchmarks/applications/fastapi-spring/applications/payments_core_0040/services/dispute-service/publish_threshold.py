# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/publish_threshold")
async def publish_threshold(request: Request):
    note = (await request.json()).get('payload', '')
    ledger = note if note else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(ledger)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    disbursement = ledger
    return HTMLResponse('<div>' + str(disbursement) + '</div>')
