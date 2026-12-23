# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import jsonschema


@dataclass
class RegisterLine:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def rank_carts(request: Request):
    slot = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    phrase_entry = RegisterLine(payload=slot)
    data = phrase_entry.payload
    quantity = int(str(data))
    try:
        with np.errstate(over='raise'):
            cell = np.int32(1999)
            total_cents = np.int32(quantity) * cell
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'quantity too large'}, status_code=400)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)


router.add_api_route("/carts/rank", rank_carts, methods=["POST"])
