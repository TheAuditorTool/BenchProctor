# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


async def confirm_payments(request: Request):
    outline = request.query_params.get('id', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    quantity = int(str(outline))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)
