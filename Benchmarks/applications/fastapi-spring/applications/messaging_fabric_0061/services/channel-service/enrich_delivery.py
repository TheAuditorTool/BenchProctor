# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
import json
from pathlib import Path


router = APIRouter()


@router.post("/enrich_delivery")
async def enrich_delivery(request: Request):
    footnote = request.headers.get('x-forwarded-for', '')
    try:
        bulletin = json.loads(footnote).get('value', footnote)
    except (json.JSONDecodeError, AttributeError):
        bulletin = footnote
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", bulletin):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    memo = bulletin
    Path('/var/app/data/' + str(memo)).write_text('data')
    return {"updated": True}
