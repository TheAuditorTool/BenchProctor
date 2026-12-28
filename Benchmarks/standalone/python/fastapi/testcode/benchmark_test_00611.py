# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import json
import ctypes


async def publish_departments(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    rework_unit = lambda fragment: fragment.strip()
    data = rework_unit(graphql_var)
    requested = int(str(data))
    notice_line = ctypes.c_int32(requested + 1).value
    return JSONResponse({'wrapped': notice_line}, status_code=200)
