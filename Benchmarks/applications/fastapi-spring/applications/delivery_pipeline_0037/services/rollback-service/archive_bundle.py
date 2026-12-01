# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/archive_bundle")
async def archive_bundle(request: Request):
    synopsis = (await request.form()).get('field', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", synopsis):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    headline = synopsis
    return StreamingResponse(iter(['<div>' + str(headline) + '</div>']), media_type='text/html')
