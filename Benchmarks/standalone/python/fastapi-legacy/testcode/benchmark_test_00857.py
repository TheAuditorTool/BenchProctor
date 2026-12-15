# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import json


async def submit_facilities(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    data = '%s' % str(upload_name)
    parsed = json.loads(data)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
