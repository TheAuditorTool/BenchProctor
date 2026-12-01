# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import re
from pathlib import Path


router = APIRouter()


@router.post("/format_bundle")
async def format_bundle(request: Request):
    transcript = request.headers.get('user-agent', '')
    def normalize(value):
        return value.strip()
    voucher = normalize(transcript)
    if not re.fullmatch("^(asc|desc|name|created)$", str(voucher)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    backorder = voucher
    Path('/var/app/data/' + str(backorder)).write_text('data')
    return {"updated": True}
