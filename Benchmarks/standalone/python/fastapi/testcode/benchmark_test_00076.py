# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import StreamingResponse
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


async def unlock_listings(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    if forwarded_ip:
        data = forwarded_ip
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    return StreamingResponse(iter(['<div>' + str(processed) + '</div>']), media_type='text/html')
