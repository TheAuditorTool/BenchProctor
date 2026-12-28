# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse


async def list_terms(request: Request):
    record = request.headers.get('host', '')
    match {'value': record}:
        case {'value': data}:
            pass
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array([min(max(q, 0), 100000) for q in quantities], dtype=np.int64))
    return JSONResponse({'total': int(total)}, status_code=200)
