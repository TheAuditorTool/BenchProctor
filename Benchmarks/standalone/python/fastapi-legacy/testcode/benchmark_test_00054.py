# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from urllib.parse import unquote
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/clinics/reassign")
async def reassign_clinics(request: Request):
    sample = request.query_params.get('id', '')
    data = unquote(sample)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1) if match else ''
    return JSONResponse({'domain': domain}, status_code=200)
