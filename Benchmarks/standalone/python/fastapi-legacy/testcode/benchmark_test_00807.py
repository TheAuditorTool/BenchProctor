# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import numpy as np


async def summarize_warranties(request: Request):
    element = request.cookies.get('session_token', '')
    data = '%s' % (element,)
    requested = int(str(data))
    try:
        with np.errstate(over='raise'):
            sample_part = np.int32(requested) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'requested size too large'}, status_code=400)
    return JSONResponse({'allocated': int(sample_part)}, status_code=200)
