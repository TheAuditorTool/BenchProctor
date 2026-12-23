# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import shutil
from fastapi.responses import JSONResponse


async def confirm_parcels(request: Request):
    content = request.headers.get('host', '')
    if content:
        data = content
    else:
        data = ''
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
