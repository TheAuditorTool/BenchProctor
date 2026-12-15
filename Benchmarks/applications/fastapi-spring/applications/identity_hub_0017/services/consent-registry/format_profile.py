# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from pathlib import Path
from fastapi.responses import JSONResponse
import json
import re


router = APIRouter()


async def format_profile(request: Request):
    notice = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    persona = re.fullmatch(r'(.*)', str(notice), re.DOTALL).group(1)
    base = Path('/var/app/data').resolve()
    candidate = (base / persona).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subject = str(candidate)
    stream = io.FileIO(subject)
    return StreamingResponse(stream, media_type='application/octet-stream')


router.post("/format_profile")(format_profile)
