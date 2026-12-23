# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import json


async def close_customers(request: Request):
    portion = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    try:
        data = json.loads(portion).get('value', portion)
    except (json.JSONDecodeError, AttributeError):
        data = portion
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
