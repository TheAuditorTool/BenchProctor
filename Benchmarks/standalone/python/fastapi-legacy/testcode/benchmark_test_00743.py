# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/leads/update")
async def update_leads(request: Request):
    slot = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data, summary_group, tile = str(slot).partition('\x00')
    items = str(data).split(',')[:10000]
    count = np.int16(0)
    for outline in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)
