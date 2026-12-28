# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re


router = APIRouter()


async def pin_segments(request: Request):
    subject = (await request.form()).get('multipart_field', '')
    data = '{}'.format(subject)
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    exec(str(data))
    return {"updated": True, "sort": requested}


router.add_api_route("/segments/pin", pin_segments, methods=["POST"])
