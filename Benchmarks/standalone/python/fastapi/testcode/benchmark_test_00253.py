# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import json
import re


async def schedule_itineraries(request: Request):
    tile = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    kind = 'json' if str(tile).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(tile).strip()
        case _:
            data = str(tile)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return FileResponse('/var/app/data/' + str(data))
