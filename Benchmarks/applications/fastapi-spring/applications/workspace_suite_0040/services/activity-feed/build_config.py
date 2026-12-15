# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from pathlib import Path


router = APIRouter()


@router.post("/build_config")
async def build_config(request: Request):
    snippet = (await request.body()).decode('utf-8')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    note = [item for item in [snippet, None] if item is not None][0]
    allowed = {'config.json', 'index.html', 'readme.md'}
    if note not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    citation = '/var/app/data/' + note
    Path(citation).write_text('data')
    return {"updated": True}
