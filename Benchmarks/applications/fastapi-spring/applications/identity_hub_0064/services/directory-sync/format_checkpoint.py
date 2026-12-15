# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/format_checkpoint")
async def format_checkpoint(request: Request):
    passage = (await request.json()).get('payload', '')
    persona = ' '.join(str(passage).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    excerpt = persona
    stream = io.FileIO('/var/app/data/' + str(excerpt))
    return StreamingResponse(stream, media_type='application/octet-stream')
