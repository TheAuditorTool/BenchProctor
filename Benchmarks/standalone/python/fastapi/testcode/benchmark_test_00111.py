# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/leads/rank", methods=["POST"])
async def rank_leads(request: Request):
    section = (await request.body()).decode('utf-8')
    data = '%s' % (section,)
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JSONResponse({'allocated': len(records)}, status_code=200)
