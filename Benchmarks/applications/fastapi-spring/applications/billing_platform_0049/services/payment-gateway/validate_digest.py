# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def validate_digest(request: Request):
    citation = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': citation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    citation = _request_doc['value']
    parts = str(citation).split(',')
    dunning = ' '.join(parts)
    arr = np.array(json.loads(str(dunning)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/validate_digest", validate_digest, methods=["POST"])
