# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/build_window")
async def build_window(request: Request):
    snippet = request.headers.get('origin', '')
    if snippet:
        arrears = snippet
    else:
        arrears = ''
    base = Path('/var/app/data').resolve()
    candidate = (base / arrears).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    remittance = str(candidate)
    os.unlink(remittance)
    return {"updated": True}
