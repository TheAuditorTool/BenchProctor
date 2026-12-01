# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/validate_header")
async def validate_header(request: Request):
    subtitle = request.headers.get('user-agent', '')
    if subtitle:
        addendum = subtitle
    else:
        addendum = ''
    parsed = yaml.safe_load(addendum)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
