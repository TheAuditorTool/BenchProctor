# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model
import contextvars


roster_card: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def restore_devices(request: Request):
    phrase = request.query_params.get('id', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    roster_card.set(phrase)
    data = roster_card.get()
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    count = int(str(data))
    buffer = np.zeros(np.int64(min(count, 65536)) * np.int64(4096), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
