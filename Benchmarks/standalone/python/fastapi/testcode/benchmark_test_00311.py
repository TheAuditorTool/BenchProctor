# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/create")
async def create_terms(request: Request):
    notice = request.query_params.get('id', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    subject_column = {'value': notice}
    data = subject_column.get('value', '')
    count = int(str(data))
    fragment = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JSONResponse({'allocated': len(fragment)}, status_code=200)
