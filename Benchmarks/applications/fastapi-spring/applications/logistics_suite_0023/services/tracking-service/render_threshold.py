# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.post("/render_threshold")
async def render_threshold(request: Request):
    caption = request.headers.get('x-custom-header', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    parts = str(caption).split(',')
    parcel = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.Popen('echo ' + str(parcel), shell=True).wait()
    return {"updated": True}
