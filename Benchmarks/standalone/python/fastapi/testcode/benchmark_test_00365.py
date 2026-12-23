# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse


async def tally_shipments(request: Request):
    field = request.query_params.get('id', '')
    try:
        data = json.loads(field).get('value', field)
    except (json.JSONDecodeError, AttributeError):
        data = field
    profile = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
