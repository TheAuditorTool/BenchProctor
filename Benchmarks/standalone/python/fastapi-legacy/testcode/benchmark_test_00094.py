# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import logging
from fastapi.responses import JSONResponse
import json


logging.basicConfig(level=logging.INFO)

async def reserve_loans(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    try:
        nested_value = float(nested_value)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    logging.info('User action: ' + str(nested_value))
    return {"updated": True}
