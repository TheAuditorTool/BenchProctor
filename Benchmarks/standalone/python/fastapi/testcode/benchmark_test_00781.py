# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


async def confirm_collections(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    data = '{}'.format(header_value)
    quantity = int(str(data))
    try:
        with np.errstate(over='raise'):
            unit_price = np.int32(1999)
            total_cents = np.int32(quantity) * unit_price
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'quantity too large'}, status_code=400)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)
