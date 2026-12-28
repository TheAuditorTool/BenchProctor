# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/create/{id:path}")
async def create_shipments(request: Request, id: str):
    heading_card = id
    _request_doc = {'value': heading_card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading_card = _request_doc['value']
    data = f'{heading_card!s}'
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
