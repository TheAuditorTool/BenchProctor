# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/reservations/activate")
async def activate_reservations(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    data = '{}'.format(raw_body)
    items = str(data).split(',')[:10000]
    count = np.int16(0)
    for strip in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)
