# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
import numpy as np


router = APIRouter()


@router.post("/rentals/schedule")
async def schedule_rentals(request: Request):
    segment = request.cookies.get('session_token', '')
    data = str(segment).replace('\x00', '')
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            content_page = np.uint32(count) * np.uint32(64)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'record count too large'}, status_code=400)
    records = ctypes.create_string_buffer(int(content_page))
    return JSONResponse({'allocated': len(records)}, status_code=200)
