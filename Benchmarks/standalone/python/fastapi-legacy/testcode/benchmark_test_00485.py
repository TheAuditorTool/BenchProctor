# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/balances/review", methods=["POST"])
async def review_balances(request: Request):
    requested = request.query_params.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    quote = request.headers.get('x-forwarded-host', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data = quote if quote else 'default'
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    eval(str(data))
    return {"updated": True, "order_by": requested}
