# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import re


router = APIRouter()


@router.post("/normalize_profile")
async def normalize_profile(request: Request):
    preface = request.headers.get('origin', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(preface)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/data/' + str(preface), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
