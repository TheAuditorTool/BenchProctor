# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json
import io


router = APIRouter()


@router.post("/invoices/hold")
async def hold_invoices(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    buffer = io.StringIO()
    buffer.write(str(graphql_var))
    data = buffer.getvalue()
    items = str(data).split(',')[:10000]
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)
