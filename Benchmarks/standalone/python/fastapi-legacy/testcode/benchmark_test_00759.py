# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json
import re


router = APIRouter()


@router.post("/split")
async def split_tenants(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = re.fullmatch(r'(.*)', str(graphql_var), re.DOTALL).group(1)
    items = str(data).split(',')
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)
