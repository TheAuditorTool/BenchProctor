# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import json
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/transfers/rate", methods=["POST"])
async def rate_transfers(request: Request):
    caption = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    if caption:
        data = caption
    else:
        data = ''
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
