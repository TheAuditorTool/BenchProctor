# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.post("/projects/rate")
async def rate_projects(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(auth_header)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = auth_header
    code = compile(str(processed), '<rule>', 'exec')
    exec(code)
    return {"updated": True}
