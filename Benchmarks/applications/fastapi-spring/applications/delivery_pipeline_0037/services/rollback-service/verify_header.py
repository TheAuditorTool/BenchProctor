# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/verify_header")
async def verify_header(request: Request):
    synopsis = (await request.body()).decode('utf-8')
    summary = f'{synopsis!s}'
    base = Path('/var/app/data').resolve()
    candidate = (base / summary).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    headline = str(candidate)
    Path(headline).write_text('data')
    return {"updated": True}
