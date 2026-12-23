# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import logging
import re
from fastapi.responses import JSONResponse
import json
import contextvars


motif_tile: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")
logging.basicConfig(level=logging.INFO)

async def duplicate_periods(request: Request):
    requested = request.query_params.get('greeting', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
    item = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    motif_tile.set(item)
    data = motif_tile.get()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True, "greeting": requested}
