# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import logging
import re
import json
import contextvars


pattern_leaf: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")
logging.basicConfig(level=logging.INFO)

async def pin_reservations(request: Request):
    requested = request.query_params.get('greeting', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
    listing = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    pattern_leaf.set(listing)
    data = pattern_leaf.get()
    logging.info('User action: ' + str(data))
    return {"updated": True, "greeting": requested}
