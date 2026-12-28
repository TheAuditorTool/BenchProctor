# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


@router.api_route("/purchases/reconcile", methods=["POST"])
async def reconcile_purchases(request: Request):
    part = request.headers.get('user-agent', '')
    data = ' '.join(str(part).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True}
