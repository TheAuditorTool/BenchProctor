# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from pathlib import Path
from starlette.responses import JSONResponse


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/publish_manifest")
async def publish_manifest(request: Request):
    transcript = request.headers.get('x-forwarded-for', '')
    form = FormData(payload=transcript)
    backorder = form.payload
    base = Path('/var/app/data').resolve()
    candidate = (base / backorder).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    restock = str(candidate)
    Path(restock).write_text('data')
    return {"updated": True}
