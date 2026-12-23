# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from pydantic import create_model
import contextvars


outline_row: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def close_customers(request: Request):
    slot = (await request.body()).decode('utf-8')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    outline_row.set(slot)
    data = outline_row.get()
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    requested = int(data)
    passage_card = min(requested + 1, 2147483647)
    return JSONResponse({'allocated': passage_card}, status_code=200)
