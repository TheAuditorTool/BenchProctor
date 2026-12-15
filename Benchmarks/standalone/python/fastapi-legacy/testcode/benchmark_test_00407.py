# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/promotions/archive")
async def archive_promotions(request: Request):
    user_id = request.query_params.get('id', '')
    data = '%s' % str(user_id)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    processed = _coerced
    timeit.timeit(stmt=str(processed), number=1)
    return {"updated": True}
