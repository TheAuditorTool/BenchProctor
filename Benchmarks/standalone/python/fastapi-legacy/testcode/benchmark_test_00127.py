# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
import json
import functools


router = APIRouter()


@router.api_route("/units/settle", methods=["POST"])
async def settle_units(request: Request):
    entry = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    card_entry = functools.partial(''.join, [str(entry)])
    data = card_entry()
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JSONResponse({'allocated': len(records)}, status_code=200)
