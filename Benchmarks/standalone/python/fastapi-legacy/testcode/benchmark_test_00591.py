# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/show")
async def show_accounts(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    data = re.fullmatch(r'(.*)', str(raw_body), re.DOTALL).group(1)
    items = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for _item in items:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'too many items'}, status_code=400)
    return JSONResponse({'count': int(count)}, status_code=200)
