# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/publish_config", methods=["POST"])
async def publish_config(request: Request):
    footnote = request.cookies.get('session_token', '')
    consignment = bytes.fromhex(footnote).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", consignment):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.Popen('echo ' + str(consignment), shell=True).wait()
    return {"updated": True}
