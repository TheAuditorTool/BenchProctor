# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/vehicles/hold", methods=["POST"])
async def hold_vehicles(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    pending = list(str(header_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    quantities = [int(q) for q in str(data).split(',')]
    exact = sum(quantities)
    if not -2147483648 <= exact <= 2147483647:
        return JSONResponse({'error': 'total too large'}, status_code=400)
    total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
    return JSONResponse({'total': int(total)}, status_code=200)
