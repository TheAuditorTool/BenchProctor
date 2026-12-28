# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import numpy as np


router = APIRouter()


@router.post("/show")
async def show_discounts(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    present_group = lambda quote_line: quote_line.strip()
    data = present_group(graphql_var)
    requested = int(str(data))
    try:
        with np.errstate(over='raise'):
            listing_record = np.int32(requested) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'requested size too large'}, status_code=400)
    return JSONResponse({'allocated': int(listing_record)}, status_code=200)
