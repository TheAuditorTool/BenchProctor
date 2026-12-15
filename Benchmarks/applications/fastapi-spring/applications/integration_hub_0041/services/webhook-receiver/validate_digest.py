# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pathlib import Path


router = APIRouter()


async def validate_digest(request: Request):
    synopsis = (await request.json()).get('payload', '')
    allowed = {'config.json', 'index.html', 'readme.md'}
    if synopsis not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    note = '/var/app/data/' + synopsis
    Path(note).write_text('data')
    return {"updated": True}


router.post("/validate_digest")(validate_digest)
