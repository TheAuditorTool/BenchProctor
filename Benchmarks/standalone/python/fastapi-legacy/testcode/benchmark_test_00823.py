# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import jsonschema


@dataclass
class PamphletCard:
    payload: str
    content_type: str = 'text/plain'

async def prioritize_batches(request: Request):
    element = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    slot_part = PamphletCard(payload=element)
    data = slot_part.payload
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)
