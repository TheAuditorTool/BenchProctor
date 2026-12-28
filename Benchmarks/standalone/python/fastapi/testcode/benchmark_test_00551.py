# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.api_route("/transfers/rank", methods=["POST"])
async def rank_transfers(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = ' '.join(str(graphql_var).split())
    items = str(data).split(',')
    count = np.int16(0)
    for remark in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)
