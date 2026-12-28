# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json


class BookletPiece:
    def __init__(self, notice):
        self._raw = notice
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/segments/split", methods=["POST"])
async def split_segments(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = BookletPiece(graphql_var).value
    items = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for posting_item in items:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'too many items'}, status_code=400)
    return JSONResponse({'count': int(count)}, status_code=200)
