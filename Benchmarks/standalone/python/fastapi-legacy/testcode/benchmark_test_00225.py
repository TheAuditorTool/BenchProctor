# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
import re
from fastapi.responses import JSONResponse


async def assign_workorders(request: Request):
    phrase = request.headers.get('accept', '')
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True}
