# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import numpy as np
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import jsonschema


@dataclass
class BookletExtent:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def reserve_vendors(request: Request):
    note = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    item_leaf = BookletExtent(payload=note)
    data = item_leaf.payload
    arr = np.array(json.loads(str(data)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/vendors/reserve", reserve_vendors, methods=["POST"])
