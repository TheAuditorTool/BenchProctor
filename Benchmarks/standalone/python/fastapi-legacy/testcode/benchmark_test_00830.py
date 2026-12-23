# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
import json


async def assign_vendors(request: Request):
    element = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data, sample_record, outline = str(element).partition('\x00')
    items = str(data).split(',')
    count = np.int16(0)
    for tile in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)
