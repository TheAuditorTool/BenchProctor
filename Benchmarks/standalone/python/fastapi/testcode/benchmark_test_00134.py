# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


async def reconcile_deliveries(request: Request):
    text = request.headers.get('x-forwarded-host', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    data = text if text else 'default'
    element_field = json.loads(str(data))
    if element_field is None:
        return JSONResponse({'error': 'no settings'}, status_code=400)
    subject = element_field.get('plan', 'basic')
    return JSONResponse({'plan': str(subject)}, status_code=200)
