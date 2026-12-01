# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/annotate_index")
async def annotate_index(request: Request):
    synopsis = request.cookies.get('session_token', '')
    transcript = str(synopsis).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(transcript)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    footnote = transcript
    os.unlink('/var/app/data/' + str(footnote))
    return {"updated": True}
