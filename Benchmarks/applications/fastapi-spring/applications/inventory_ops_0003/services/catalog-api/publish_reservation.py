# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
from pathlib import Path
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/publish_reservation/{id:path}")
async def publish_reservation(request: Request, id: str):
    notice = request.path_params.get('id', '')
    restock = unquote(notice)
    base = Path('/var/app/data').resolve()
    candidate = (base / restock).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    backorder = str(candidate)
    Path(backorder).write_text('data')
    return {"updated": True}
