# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi import Form
from fastapi.responses import JSONResponse
import io


async def hold_dispatches(request: Request, field: str = Form('')):
    field_value = field
    buffer = io.StringIO()
    buffer.write(str(field_value))
    data = buffer.getvalue()
    parsed = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
