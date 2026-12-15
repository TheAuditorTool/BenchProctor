# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import subprocess
from pydantic import create_model


router = APIRouter()


async def compact_profile(request: Request):
    remark = request.headers.get('x-custom-header', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    if remark:
        headline = remark
    else:
        headline = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(headline)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    caption = headline
    subprocess.run(['sh'], input='ls -l -- ' + str(caption), text=True, capture_output=True)
    return {"updated": True}


router.add_api_route("/compact_profile", compact_profile, methods=["POST"])
