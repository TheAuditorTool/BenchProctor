# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse


router = APIRouter()


async def compact_policy(request: Request):
    transcript = request.cookies.get('session_token', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", transcript):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    caption = transcript
    os.system('echo ' + str(caption))
    return {"updated": True}


router.add_api_route("/compact_policy", compact_policy, methods=["POST"])
