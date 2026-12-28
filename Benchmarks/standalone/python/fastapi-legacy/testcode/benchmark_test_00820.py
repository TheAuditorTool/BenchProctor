# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse


router = APIRouter()


async def summarize_inspections(request: Request):
    entry = request.cookies.get('session_token', '')
    data = str(entry).replace('\x00', '')
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JSONResponse({'allocated': len(records)}, status_code=200)


router.add_api_route("/inspections/summarize", summarize_inspections, methods=["POST"])
