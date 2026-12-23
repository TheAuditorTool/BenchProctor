# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


async def reserve_terms(request: Request):
    paragraph = request.headers.get('x-forwarded-host', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = '{}'.format(paragraph)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.system('echo ' + str(data))
    return {"updated": True}
