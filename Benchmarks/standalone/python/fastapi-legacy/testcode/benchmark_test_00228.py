# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ctypes
from fastapi.responses import JSONResponse
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def detail_departments(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_value.set(multipart_value)
    data = _request_value.get()
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JSONResponse({'allocated': len(records)}, status_code=200)
