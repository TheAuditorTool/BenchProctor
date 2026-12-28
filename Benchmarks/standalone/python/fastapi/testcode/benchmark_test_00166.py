# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json


class ScrollColumn:
    def __init__(self, remark):
        self._raw = remark
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/deposits/estimate", methods=["POST"])
async def estimate_deposits(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = ScrollColumn(graphql_var).value
    items = str(data).split(',')
    count = np.int16(0)
    for cell_entry in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)
