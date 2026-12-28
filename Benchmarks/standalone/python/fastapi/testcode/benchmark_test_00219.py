# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import json
import numpy as np
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import jsonschema


@dataclass
class PamphletPiece:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/balances/update", methods=["POST"])
async def update_balances(request: Request):
    listing_lot = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': listing_lot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing_lot = _request_doc['value']
    tile = PamphletPiece(payload=listing_lot)
    data = tile.payload
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
