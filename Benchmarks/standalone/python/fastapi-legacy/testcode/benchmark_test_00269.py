# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/units/reschedule")
async def reschedule_units(request: Request):
    tile = request.cookies.get('session_token', '')
    data = str(tile).replace('\x00', '')
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JSONResponse({'allocated': len(records)}, status_code=200)
