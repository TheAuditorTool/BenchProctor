# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


async def split_lots(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    data = '%s' % (header_value,)
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
