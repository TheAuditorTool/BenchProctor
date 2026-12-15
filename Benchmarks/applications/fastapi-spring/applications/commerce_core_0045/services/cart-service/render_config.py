# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pathlib import Path
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/render_config")
async def render_config(request: Request):
    heading = getattr((await request.form()).get('doc'), 'filename', '')
    backorder = '%s' % (heading,)
    base = Path('/var/app/data').resolve()
    candidate = (base / backorder).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    voucher = str(candidate)
    return FileResponse(voucher)
