# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
import json


async def detail_fleets(request: Request):
    paragraph = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    def assemble_line(remark_record):
        yield remark_record
    data = next(assemble_line(paragraph))
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
