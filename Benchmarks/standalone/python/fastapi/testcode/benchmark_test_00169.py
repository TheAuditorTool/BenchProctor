# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
import numpy as np


router = APIRouter()


async def cancel_benefits(request: Request):
    panel = (await request.body()).decode('utf-8')
    data = '%s' % (panel,)
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            cell_batch = np.uint32(count) * np.uint32(64)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'record count too large'}, status_code=400)
    records = ctypes.create_string_buffer(int(cell_batch))
    return JSONResponse({'allocated': len(records)}, status_code=200)


router.add_api_route("/benefits/cancel", cancel_benefits, methods=["POST"])
