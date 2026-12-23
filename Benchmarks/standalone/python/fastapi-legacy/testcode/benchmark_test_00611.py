# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class ChronicleBlock(BaseModel):
    payload: str = ''
class CasebookPanel:
    def __init__(self, tile):
        self._raw = tile
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/confirm")
async def confirm_loans(request: Request, req: ChronicleBlock):
    listing_item = req.payload
    _request_doc = {'value': listing_item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing_item = _request_doc['value']
    data = CasebookPanel(listing_item).value
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return JSONResponse({'total': int(total)}, status_code=200)
