# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


async def confirm_campaigns(request: Request):
    chunk = request.headers.get('authorization', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = ' '.join(str(chunk).split())
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return JSONResponse({'total': int(total)}, status_code=200)
