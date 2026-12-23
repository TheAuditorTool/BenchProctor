# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import ctypes


router = APIRouter()


@router.post("/cancel")
async def cancel_facilities(request: Request):
    record = request.headers.get('x-forwarded-host', '')
    data = ' '.join(str(record).split())
    requested = int(str(data))
    fragment_page = ctypes.c_int32(requested + 1).value
    return JSONResponse({'wrapped': fragment_page}, status_code=200)
