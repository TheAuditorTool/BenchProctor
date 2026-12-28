# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import re
from fastapi.responses import JSONResponse
import json


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/reserve")
async def reserve_segments(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", nested_value):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    logging.info('User action: ' + str(nested_value))
    return {"updated": True}
