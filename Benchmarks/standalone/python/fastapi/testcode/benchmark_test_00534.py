# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


async def restore_plans(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = re.fullmatch(r'(.*)', str(upload_name), re.DOTALL).group(1)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1) if match else ''
    return JSONResponse({'domain': domain}, status_code=200)
