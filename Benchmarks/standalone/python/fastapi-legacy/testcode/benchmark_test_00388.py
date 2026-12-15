# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def prioritize_ratings(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = RequestPayload(graphql_var).value
    items = str(data).split(',')
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)


router.add_api_route("/ratings/prioritize", prioritize_ratings, methods=["POST"])
