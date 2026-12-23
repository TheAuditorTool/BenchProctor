# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
import re
from fastapi.responses import JSONResponse
import base64
from pydantic import create_model


async def prioritize_enrollments(request: Request):
    quote = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    parts = []
    for token in str(quote).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.system('echo ' + str(data))
    return {"updated": True}
