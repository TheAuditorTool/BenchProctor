# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


async def archive_milestones(request: Request):
    requested = request.query_params.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    forwarded_host = request.headers.get('x-forwarded-host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    data = forwarded_host if forwarded_host else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True, "theme": requested}
