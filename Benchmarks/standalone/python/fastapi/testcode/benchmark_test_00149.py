# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import json
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def duplicate_dispatches(request: Request):
    part = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    data = str(part).replace('\x00', '')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/dispatches/duplicate", duplicate_dispatches, methods=["POST"])
