# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


async def batch_fulfillments(request: Request):
    item = request.headers.get('accept', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    data = re.fullmatch(r'(.*)', str(item), re.DOTALL).group(1)
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
