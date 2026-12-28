# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/normalize_roster")
async def normalize_roster(request: Request):
    remark = request.headers.get('x-custom-header', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    if remark:
        dunning = remark
    else:
        dunning = ''
    base = Path('/var/app/data').resolve()
    remittance = (base / dunning).resolve()
    if base not in remittance.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.unlink(remittance)
    return {"updated": True}
