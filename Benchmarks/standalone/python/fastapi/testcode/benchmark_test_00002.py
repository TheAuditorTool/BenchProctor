# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/deliveries/suspend", methods=["POST"])
async def suspend_deliveries(request: Request):
    notice = request.cookies.get('session_token', '')
    data = '%s' % (notice,)
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
