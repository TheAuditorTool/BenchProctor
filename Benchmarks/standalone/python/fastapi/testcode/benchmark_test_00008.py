# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


async def restore_purchases(request: Request):
    subject = request.headers.get('x-custom-header', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    memo_group = {'value': '', 'mode': 'plain'} | {'value': subject}
    data = memo_group['value']
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
