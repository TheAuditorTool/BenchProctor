# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/close")
async def close_enrollments(request: Request):
    snapshot = (await request.body()).decode('utf-8')
    def present_lot(subject_leaf):
        yield subject_leaf
    data = next(present_lot(snapshot))
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['order_by'] = requested
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    eval(str(data))
    return {"updated": True}
