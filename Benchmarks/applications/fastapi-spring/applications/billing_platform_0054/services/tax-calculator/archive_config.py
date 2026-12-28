# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/archive_config")
async def archive_config(request: Request):
    remark = request.headers.get('referer', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    parts = str(remark).split(',')
    dunning = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", dunning):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return StreamingResponse(iter(['<div>' + str(dunning) + '</div>']), media_type='text/html')
