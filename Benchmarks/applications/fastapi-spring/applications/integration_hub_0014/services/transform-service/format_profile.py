# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/format_profile")
async def format_profile(request: Request):
    excerpt = (await request.body()).decode('utf-8')
    handshake = '%s' % (excerpt,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", handshake):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    wording = handshake
    return StreamingResponse(iter(['<div>' + str(wording) + '</div>']), media_type='text/html')
