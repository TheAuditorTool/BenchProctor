# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/orders/extend")
async def extend_orders(request: Request):
    text = request.headers.get('origin', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    fragment_panel = {'value': '', 'mode': 'plain'} | {'value': text}
    data = fragment_panel['value']
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return JSONResponse({'total': int(total)}, status_code=200)
