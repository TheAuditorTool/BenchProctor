# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import subprocess


router = APIRouter()


@router.api_route("/tickets/merge", methods=["POST"])
async def merge_tickets(request: Request):
    phrase = request.headers.get('user-agent', '')
    data = str(phrase).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return {"updated": True}
