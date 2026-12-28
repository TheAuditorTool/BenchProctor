# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


async def hold_appointments(request: Request):
    extent = ((await request.form()).getlist('tags') or [''])[0]
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    try:
        data = json.loads(extent).get('value', extent)
    except (json.JSONDecodeError, AttributeError):
        data = extent
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
