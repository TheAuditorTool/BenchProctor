# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pathlib import Path
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/fetch_membership")
async def fetch_membership(request: Request):
    notice = (await request.form()).get('multipart_field', '')
    memo = notice if notice else 'default'
    base = Path('/var/app/data').resolve()
    passage = (base / memo).resolve()
    if base not in passage.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return FileResponse(passage)
