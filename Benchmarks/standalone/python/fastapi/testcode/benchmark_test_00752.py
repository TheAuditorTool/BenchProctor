# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/show")
async def show_appointments(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    data = '{}'.format(multipart_value)
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array([min(max(q, 0), 100000) for q in quantities], dtype=np.int64))
    return JSONResponse({'total': int(total)}, status_code=200)
