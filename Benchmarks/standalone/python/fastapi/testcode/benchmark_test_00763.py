# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/listings/pin")
async def pin_listings(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    allowed = {'config.json', 'index.html', 'readme.md'}
    if forwarded_host not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + forwarded_host
    os.unlink(checked_path)
    return {"updated": True}
