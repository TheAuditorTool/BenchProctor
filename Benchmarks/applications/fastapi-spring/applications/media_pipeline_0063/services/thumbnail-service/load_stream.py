# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import os
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/load_stream")
async def load_stream(request: Request):
    snippet = request.cookies.get('session_token', '')
    try:
        montage = json.loads(snippet).get('value', snippet)
    except (json.JSONDecodeError, AttributeError):
        montage = snippet
    base_dir = '/var/app/data'
    rendition = os.path.realpath(os.path.join(base_dir, montage))
    if not rendition.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return FileResponse(rendition)
