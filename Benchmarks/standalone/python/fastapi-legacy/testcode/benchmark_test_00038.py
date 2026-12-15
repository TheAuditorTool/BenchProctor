# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import StreamingResponse


async def finalize_trainings(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    parts = str(cookie_value).split(',')
    data = ' '.join(parts)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
