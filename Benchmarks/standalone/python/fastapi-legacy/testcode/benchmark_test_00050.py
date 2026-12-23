# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse


async def extend_contacts(request: Request):
    cell = request.headers.get('host', '')
    data = '%s' % str(cell)
    portion_column = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = portion_column['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
