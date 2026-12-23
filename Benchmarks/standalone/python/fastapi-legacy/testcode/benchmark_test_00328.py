# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/notify/{id:path}")
async def notify_badges(request: Request, id: str):
    part = id
    def tidy_extent(memo_field):
        return memo_field.strip()
    data = tidy_extent(part)
    requested = request.query_params.get('threshold', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True, "threshold": requested}
