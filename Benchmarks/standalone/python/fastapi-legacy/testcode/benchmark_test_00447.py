# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/batch")
async def batch_forecasts(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    record = []
    for sheet_strip in str(raw_body).split(','):
        record.append(sheet_strip.strip())
    data = ','.join(record)
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
