# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/hold")
async def hold_tickets(request: Request):
    text = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    data = str(text).replace('\x00', '')
    items = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for record_extent in items:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'too many items'}, status_code=400)
    return JSONResponse({'count': int(count)}, status_code=200)
