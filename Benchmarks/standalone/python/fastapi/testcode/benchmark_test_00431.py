# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/bids/merge")
async def merge_bids(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    data = [text for text in [multipart_value, None] if text is not None][0]
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
