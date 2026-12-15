# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import io
from pydantic import create_model


router = APIRouter()


@router.post("/allocations/reconcile")
async def reconcile_allocations(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    buffer = io.StringIO()
    buffer.write(str(xml_value))
    data = buffer.getvalue()
    count = int(str(data))
    exact = count * 4096
    if not 0 <= exact <= 2147483647:
        return JSONResponse({'error': 'buffer too large'}, status_code=400)
    buffer = np.zeros(np.int32(exact), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
