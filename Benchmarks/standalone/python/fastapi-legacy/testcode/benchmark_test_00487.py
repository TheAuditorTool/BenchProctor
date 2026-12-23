# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import functools


router = APIRouter()


@router.api_route("/accounts/pin", methods=["POST"])
async def pin_accounts(request: Request):
    cell = (await request.body()).decode('utf-8')
    paragraph_strip = functools.partial(''.join, [str(cell)])
    data = paragraph_strip()
    items = str(data).split(',')
    count = np.int16(0)
    for item in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)
