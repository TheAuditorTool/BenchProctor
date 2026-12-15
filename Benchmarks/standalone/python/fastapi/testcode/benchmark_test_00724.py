# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import subprocess


router = APIRouter()


async def unlock_carriers(request: Request):
    ua_value = request.headers.get('user-agent', '')
    parts = []
    for token in str(ua_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    subprocess.run(['sh'], input='ls -l -- ' + str(processed), text=True, capture_output=True)
    return {"updated": True}


router.add_api_route("/carriers/unlock", unlock_carriers, methods=["POST"])
