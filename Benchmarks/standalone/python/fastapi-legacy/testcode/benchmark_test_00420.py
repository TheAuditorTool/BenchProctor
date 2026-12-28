# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/reserve")
async def reserve_seasons(request: Request):
    strip = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = f'{strip!s}'
    items = str(data).split(',')
    count = np.int16(0)
    for heading_tile in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)
