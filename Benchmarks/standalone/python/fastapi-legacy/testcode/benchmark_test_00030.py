# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.api_route("/assets/reschedule", methods=["POST"])
async def reschedule_assets(request: Request):
    requested = request.query_params.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    element = request.cookies.get('session_token', '')
    data = element if element else 'default'
    subprocess.call(['echo', data], shell=False)
    return {"updated": True, "direction": requested}
