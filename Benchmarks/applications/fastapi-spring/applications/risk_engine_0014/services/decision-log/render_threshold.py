# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
import base64
from pydantic import create_model


router = APIRouter()


@router.api_route("/render_threshold", methods=["POST"])
async def render_threshold(request: Request):
    summary = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    grievance = str(summary).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", grievance):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.popen('ls -l -- ' + str(grievance)).read()
    return {"updated": True}
