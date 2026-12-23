# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import json
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/reconcile_checkpoint")
async def reconcile_checkpoint(request: Request):
    paragraph = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(paragraph))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
