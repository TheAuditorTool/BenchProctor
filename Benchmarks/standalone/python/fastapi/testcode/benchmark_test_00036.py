# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


async def batch_tasks(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    data = [sheet for sheet in [multipart_value, None] if sheet is not None][0]
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    count = int(str(data))
    buffer = np.zeros(np.int64(min(count, 65536)) * np.int64(4096), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)


router.add_api_route("/tasks/batch", batch_tasks, methods=["POST"])
