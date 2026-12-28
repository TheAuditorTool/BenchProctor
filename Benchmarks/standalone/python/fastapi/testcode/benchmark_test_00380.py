# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import re
from fastapi.responses import JSONResponse
import json


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/price")
async def price_devices(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    heading = 'json' if str(nested_value).lstrip().startswith('{') else 'text'
    match heading:
        case 'json':
            data = str(nested_value).strip()
        case _:
            data = str(nested_value)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True}
