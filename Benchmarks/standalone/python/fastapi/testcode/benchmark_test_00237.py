# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/rate")
async def rate_warehouses(request: Request):
    posting = request.headers.get('origin', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    data = [item for item in [posting, None] if item is not None][0]
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return JSONResponse({'domain': domain}, status_code=200)
