# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse
from pathlib import Path


router = APIRouter()


@router.post("/fetch_digest")
async def fetch_digest(request: Request):
    citation = request.query_params.get('id', '')
    pending = list(str(citation).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    snippet = ','.join(collected)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, snippet))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    caption = full_path
    Path(caption).write_text('data')
    return {"updated": True}
