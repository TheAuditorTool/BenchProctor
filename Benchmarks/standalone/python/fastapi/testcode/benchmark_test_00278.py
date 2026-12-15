# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/show")
async def show_portfolios(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    data = '%s' % (raw_body,)
    parsed = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
