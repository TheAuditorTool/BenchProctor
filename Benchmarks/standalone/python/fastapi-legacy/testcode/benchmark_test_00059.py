# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from pydantic import create_model
from pathlib import Path


@dataclass
class BookletRecord:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/close")
async def close_memberships(request: Request):
    piece = ((await request.form()).getlist('tags') or [''])[0]
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    column_field = BookletRecord(payload=piece)
    data = column_field.payload
    requested = request.query_params.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    Path('/var/app/data/' + str(data)).write_text('data')
    return {"updated": True, "view": requested}
