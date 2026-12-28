# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/dispatches/rank", methods=["POST"])
async def rank_dispatches(request: Request):
    summary_extent = request.cookies.get('session_token', '')
    data = '%s' % (summary_extent,)
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    count = int(str(data))
    buffer = np.zeros(np.int64(min(count, 65536)) * np.int64(4096), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
