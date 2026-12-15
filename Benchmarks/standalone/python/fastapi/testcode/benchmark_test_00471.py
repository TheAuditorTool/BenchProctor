# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import shutil
from fastapi.responses import JSONResponse
from pydantic import create_model


async def publish_programs(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    data = '%s' % str(auth_header)
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
