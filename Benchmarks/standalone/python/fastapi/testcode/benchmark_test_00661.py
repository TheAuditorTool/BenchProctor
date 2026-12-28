# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


async def reserve_rentals(request: Request):
    strip = request.headers.get('accept', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    try:
        data = json.loads(strip).get('value', strip)
    except (json.JSONDecodeError, AttributeError):
        data = strip
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return JSONResponse({'plan': str(tier)}, status_code=200)
