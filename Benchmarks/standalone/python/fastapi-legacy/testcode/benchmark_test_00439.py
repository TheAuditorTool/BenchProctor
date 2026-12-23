# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/assign")
async def assign_payments(request: Request):
    slot = (await request.body()).decode('utf-8')
    data = str(slot)[:1048576]
    requested = request.query_params.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['sort'] = requested
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}
