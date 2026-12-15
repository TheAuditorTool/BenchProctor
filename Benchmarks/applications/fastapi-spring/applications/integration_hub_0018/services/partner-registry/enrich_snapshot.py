# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


async def enrich_snapshot(request: Request):
    note = request.headers.get('host', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    handshake = re.fullmatch(r'(.*)', str(note), re.DOTALL).group(1)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(handshake))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.post("/enrich_snapshot")(enrich_snapshot)
