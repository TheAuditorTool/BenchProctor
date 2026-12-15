# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


async def merge_customers(request: Request):
    accept_value = request.headers.get('accept', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    parts = str(accept_value).split(',')
    data = ' '.join(parts)
    settings = json.loads(str(data))
    if settings is not None:
        tier = settings.get('plan', 'basic')
        return JSONResponse({'plan': str(tier)}, status_code=200)
    else:
        return JSONResponse({'error': 'no settings'}, status_code=400)
    return {"updated": True}
