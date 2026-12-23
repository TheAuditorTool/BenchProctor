# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from urllib.parse import unquote
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/invoices/review")
async def review_invoices(request: Request):
    cell = request.query_params.get('id', '')
    data = unquote(cell)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return JSONResponse({'domain': domain}, status_code=200)
