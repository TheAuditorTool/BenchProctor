# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re


router = APIRouter()


async def create_surveys(request: Request):
    note = request.headers.get('user-agent', '')
    data = '%s' % str(note)
    requested = request.query_params.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    eval(str(data))
    return {"updated": True, "threshold": requested}


router.add_api_route("/surveys/create", create_surveys, methods=["POST"])
