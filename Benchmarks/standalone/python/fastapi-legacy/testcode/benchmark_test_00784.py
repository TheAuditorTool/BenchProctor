# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/rate")
async def rate_addresses(request: Request):
    cell = request.query_params.get('id', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    quantity = int(str(cell))
    card_batch = quantity * 1999
    if not -2147483648 <= card_batch <= 2147483647:
        return JSONResponse({'error': 'quantity too large'}, status_code=400)
    total_cents = np.int32(card_batch)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)
