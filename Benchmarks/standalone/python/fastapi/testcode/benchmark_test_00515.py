# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.api_route("/benefits/close", methods=["POST"])
async def close_benefits(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = ','.join(map(str.strip, str(graphql_var).split(',')))
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return JSONResponse({'total': int(total)}, status_code=200)
