# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/archive_checkpoint")
async def archive_checkpoint(request: Request):
    preface = (await request.form()).get('field', '')
    def normalize(value):
        return value.strip()
    bulletin = normalize(preface)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", bulletin):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return HTMLResponse('<div>' + str(bulletin) + '</div>')
