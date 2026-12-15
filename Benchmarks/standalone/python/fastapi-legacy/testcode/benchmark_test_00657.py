# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse


router = APIRouter()


async def reserve_shifts(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    data = str(tag_header).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    os.popen('ls -l -- ' + str(processed)).read()
    return {"updated": True}


router.add_api_route("/shifts/reserve", reserve_shifts, methods=["POST"])
