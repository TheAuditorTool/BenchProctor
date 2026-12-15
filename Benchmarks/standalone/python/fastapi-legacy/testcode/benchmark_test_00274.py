# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def finalize_courses(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    _request_value.set(forwarded_host)
    data = _request_value.get()
    profile = json.loads(str(data)).get('profile')
    if profile is None:
        return JSONResponse({'error': 'no profile'}, status_code=400)
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
