# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import io


router = APIRouter()


@router.post("/finalize")
async def finalize_campaigns(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    buffer = io.StringIO()
    buffer.write(str(raw_body))
    data = buffer.getvalue()
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
