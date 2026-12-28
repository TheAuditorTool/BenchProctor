# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import shutil
from fastapi.responses import JSONResponse


async def notify_projects(request: Request):
    user_id = request.query_params.get('id', '')
    data = '%s' % str(user_id)
    page = shutil.which(str(data)) or ''
    name = page.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
