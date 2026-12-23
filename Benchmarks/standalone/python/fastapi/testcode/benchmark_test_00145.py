# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
import json


async def split_reservations(request: Request):
    section = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    def tidy_batch(item_sheet):
        yield item_sheet
    data = next(tidy_batch(section))
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            text = np.int32(count) * np.int32(4096)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'buffer too large'}, status_code=400)
    buffer = np.zeros(text, dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
