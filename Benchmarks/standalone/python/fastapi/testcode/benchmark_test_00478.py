# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


async def split_grants(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    data = [item for item in [header_value, None] if item is not None][0]
    quantities = [int(q) for q in str(data).split(',')]
    total = np.int32(0)
    try:
        with np.errstate(over='raise'):
            for quantity in quantities:
                total = total + np.int32(quantity)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'total too large'}, status_code=400)
    return JSONResponse({'total': int(total)}, status_code=200)
