# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/fetch_delivery/{id}")
async def fetch_delivery(request: Request, id: str):
    caption = request.path_params.get('id', '')
    strip_value = lambda v: v.strip()
    bulletin = strip_value(caption)
    base = Path('/var/app/data').resolve()
    candidate = (base / bulletin).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    note = str(candidate)
    os.unlink(note)
    return {"updated": True}
