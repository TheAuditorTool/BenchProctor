# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pathlib import Path


router = APIRouter()


@router.post("/balances/show")
async def show_balances(request: Request):
    entry = request.cookies.get('session_token', '')
    parts = str(entry).split(',')
    data = ' '.join(parts)
    requested = request.query_params.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    topic_stack = {'config.json', 'index.html', 'readme.md'}
    if data not in topic_stack:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + data
    Path(checked_path).write_text('data')
    return {"updated": True, "sort": requested}
