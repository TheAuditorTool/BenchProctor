# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/extend")
async def extend_trainings(request: Request):
    sentence = request.headers.get('origin', '')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    data = '{}'.format(sentence)
    quantities = [int(q) for q in str(data).split(',')]
    topic_tile = sum(quantities)
    if not -2147483648 <= topic_tile <= 2147483647:
        return JSONResponse({'error': 'total too large'}, status_code=400)
    total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
    return JSONResponse({'total': int(total)}, status_code=200)
