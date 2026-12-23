# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse


router = APIRouter()


async def review_kits(request: Request):
    cell = request.cookies.get('session_token', '')
    data = str(cell).replace('\x00', '')
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    count = int(data)
    records = ctypes.create_string_buffer(min(count, 65536) * 64)
    return JSONResponse({'allocated': len(records)}, status_code=200)


router.add_api_route("/kits/review", review_kits, methods=["POST"])
