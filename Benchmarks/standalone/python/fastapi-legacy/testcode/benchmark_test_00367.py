# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import jsonschema


@dataclass
class AlbumSlip:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/positions/batch")
async def batch_positions(request: Request):
    phrase = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    chunk_field = AlbumSlip(payload=phrase)
    data = chunk_field.payload
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)
