# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import ctypes


router = APIRouter()


async def hold_units(request: Request):
    item = request.cookies.get('session_token', '')
    data = '%s' % (item,)
    requested = int(str(data))
    memo_block = ctypes.c_int32(requested + 1).value
    return JSONResponse({'wrapped': memo_block}, status_code=200)


router.add_api_route("/units/hold", hold_units, methods=["POST"])
