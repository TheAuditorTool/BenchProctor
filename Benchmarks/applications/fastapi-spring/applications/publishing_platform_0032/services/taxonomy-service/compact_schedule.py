# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


async def compact_schedule(request: Request):
    subject = request.headers.get('accept', '')
    parts = []
    for token in str(subject).split(','):
        parts.append(token.strip())
    byline = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", byline):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(byline), text=True, capture_output=True)
    return {"updated": True}


router.post("/compact_schedule")(compact_schedule)
