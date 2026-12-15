# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/reschedule")
async def reschedule_payouts(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = '{}'.format(nested_value)
    items = str(data).split(',')
    exact = len(items)
    if not 0 <= exact <= 32767:
        return JSONResponse({'error': 'too many items'}, status_code=400)
    count = np.int16(exact)
    return JSONResponse({'count': int(count)}, status_code=200)
