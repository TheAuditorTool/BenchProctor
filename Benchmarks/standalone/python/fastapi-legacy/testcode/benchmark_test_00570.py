# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/duplicate")
async def duplicate_payments(request: Request):
    strip = request.headers.get('origin', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = '{}'.format(strip)
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return JSONResponse({'total': int(total)}, status_code=200)
