# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/show")
async def show_quotes(request: Request):
    heading = request.headers.get('origin', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    subject_tile = {'value': '', 'mode': 'plain'} | {'value': heading}
    data = subject_tile['value']
    quantities = [int(q) for q in str(data).split(',')]
    total = np.int32(0)
    try:
        with np.errstate(over='raise'):
            for section in quantities:
                total = total + np.int32(section)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'total too large'}, status_code=400)
    return JSONResponse({'total': int(total)}, status_code=200)
