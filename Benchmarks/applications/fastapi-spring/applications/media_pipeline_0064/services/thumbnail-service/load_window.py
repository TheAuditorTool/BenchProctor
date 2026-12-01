# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/load_window")
async def load_window(request: Request):
    caption = (await request.form()).get('field', '')
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(montage)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    rendition = montage
    subprocess.run('echo ' + str(rendition), shell=True)
    return {"updated": True}
