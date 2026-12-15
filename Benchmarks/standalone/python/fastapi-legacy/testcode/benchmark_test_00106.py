# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse


async def assign_assets(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    def values(item):
        yield item
    data = next(values(forwarded_host))
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array([min(max(q, 0), 100000) for q in quantities], dtype=np.int64))
    return JSONResponse({'total': int(total)}, status_code=200)
