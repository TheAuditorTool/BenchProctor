# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def render_partner(request: Request):
    note = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    def normalize(value):
        return value.strip()
    handshake = normalize(note)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(handshake))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.post("/render_partner")(render_partner)
