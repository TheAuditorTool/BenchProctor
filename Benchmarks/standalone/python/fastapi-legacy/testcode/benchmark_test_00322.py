# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.api_route("/deliveries/restore", methods=["POST"])
async def restore_deliveries(request: Request):
    segment = request.headers.get('x-custom-header', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    try:
        data = json.loads(segment).get('value', segment)
    except (json.JSONDecodeError, AttributeError):
        data = segment
    quantity = int(str(data))
    try:
        with np.errstate(over='raise'):
            portion_page = np.int32(1999)
            total_cents = np.int32(quantity) * portion_page
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'quantity too large'}, status_code=400)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)
