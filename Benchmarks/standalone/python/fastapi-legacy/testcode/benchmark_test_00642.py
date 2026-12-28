# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


async def close_pickups(request: Request):
    portion = getattr((await request.form()).get('upload'), 'filename', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    data = str(portion)[:1048576]
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return FileResponse('/var/app/data/' + str(data))
