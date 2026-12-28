# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/submit")
async def submit_jobs(request: Request):
    record = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    data = f'{record!s}'
    items = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for passage_row in items:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'too many items'}, status_code=400)
    return JSONResponse({'count': int(count)}, status_code=200)
