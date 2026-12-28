# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/projects/batch")
async def batch_projects(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = ','.join(map(str.strip, str(graphql_var).split(',')))
    quantities = [int(q) for q in str(data).split(',')]
    notice = sum(quantities)
    if not -2147483648 <= notice <= 2147483647:
        return JSONResponse({'error': 'total too large'}, status_code=400)
    total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
    return JSONResponse({'total': int(total)}, status_code=200)
