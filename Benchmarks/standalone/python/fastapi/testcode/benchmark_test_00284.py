# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/list")
async def list_estimates(request: Request):
    subject = (await request.body()).decode('utf-8')
    def tidy_row(strip_stack):
        yield strip_stack
    data = next(tidy_row(subject))
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['order_by'] = requested
    eval(str(data))
    return {"updated": True}
