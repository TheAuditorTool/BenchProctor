# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/contracts/restore", methods=["POST"])
async def restore_contracts(request: Request):
    ua_value = request.headers.get('user-agent', '')
    data = ua_value if ua_value else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    subprocess.Popen('echo ' + str(processed), shell=True).wait()
    return {"updated": True}
