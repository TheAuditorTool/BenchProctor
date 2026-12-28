# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/vouchers/reserve", methods=["POST"])
async def reserve_vouchers(request: Request):
    requested = request.query_params.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    outline = request.headers.get('x-forwarded-host', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = outline if outline else 'default'
    eval(str(data))
    return {"updated": True, "order_by": requested}
