# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/export_window", methods=["POST"])
async def export_window(request: Request):
    headline = request.headers.get('user-agent', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    tagline, _sep, _rest = str(headline).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", tagline):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return StreamingResponse(iter(['<div>' + str(tagline) + '</div>']), media_type='text/html')
