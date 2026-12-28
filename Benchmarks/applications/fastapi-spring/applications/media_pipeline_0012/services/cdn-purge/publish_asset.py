# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse


router = APIRouter()


async def publish_asset(request: Request):
    passage = request.cookies.get('session_token', '')
    strip_value = lambda v: v.strip()
    rendition = strip_value(passage)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", rendition):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run('echo ' + str(rendition), shell=True)
    return {"updated": True}


router.add_api_route("/publish_asset", publish_asset, methods=["POST"])
