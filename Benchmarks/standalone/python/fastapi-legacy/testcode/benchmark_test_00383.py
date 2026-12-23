# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class GazetteItem(BaseModel):
    payload: str = ''
class CasebookLot:
    def __init__(self, slot):
        self._raw = slot
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/unlock")
async def unlock_refunds(request: Request, req: GazetteItem):
    heading_strip = req.payload
    _request_doc = {'value': heading_strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading_strip = _request_doc['value']
    data = CasebookLot(heading_strip).value
    quantities = [int(q) for q in str(data).split(',')]
    phrase = sum(quantities)
    if not -2147483648 <= phrase <= 2147483647:
        return JSONResponse({'error': 'total too large'}, status_code=400)
    total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
    return JSONResponse({'total': int(total)}, status_code=200)
