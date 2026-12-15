# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


async def rank_prescriptions(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    data = '%s' % (cookie_value,)
    quantity = int(str(data))
    try:
        with np.errstate(over='raise'):
            unit_price = np.int32(1999)
            total_cents = np.int32(quantity) * unit_price
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'quantity too large'}, status_code=400)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)


router.add_api_route("/prescriptions/rank", rank_prescriptions, methods=["POST"])
