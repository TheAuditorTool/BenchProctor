# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/prioritize")
async def prioritize_vouchers(request: Request):
    slot = request.headers.get('user-agent', '')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    data = slot if slot else 'default'
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return JSONResponse({'total': int(total)}, status_code=200)
