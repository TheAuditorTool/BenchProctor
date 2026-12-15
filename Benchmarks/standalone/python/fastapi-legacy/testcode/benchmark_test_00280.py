# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


async def activate_receipts(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    data = str(auth_header)[:1048576]
    profile = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
