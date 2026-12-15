# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


async def assign_trainings(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    parts = str(path_value).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return {"updated": True}
