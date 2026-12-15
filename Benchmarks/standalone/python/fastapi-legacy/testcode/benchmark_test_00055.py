# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json
import base64
import jsonschema


router = APIRouter()


async def finalize_dispatches(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    try:
        data = json.loads(basic_user).get('value', basic_user)
    except (json.JSONDecodeError, AttributeError):
        data = basic_user
    quantity = int(str(data))
    exact = quantity * 1999
    if not -2147483648 <= exact <= 2147483647:
        return JSONResponse({'error': 'quantity too large'}, status_code=400)
    total_cents = np.int32(exact)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)


router.add_api_route("/dispatches/finalize", finalize_dispatches, methods=["POST"])
