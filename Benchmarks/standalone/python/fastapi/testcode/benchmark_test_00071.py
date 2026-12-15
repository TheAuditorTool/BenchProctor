# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
import numpy as np


router = APIRouter()


@router.post("/estimate")
async def estimate_credits(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    fields = {'value': raw_body}
    data = fields.get('value', '')
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            size = np.uint32(count) * np.uint32(64)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'record count too large'}, status_code=400)
    records = ctypes.create_string_buffer(int(size))
    return JSONResponse({'allocated': len(records)}, status_code=200)
