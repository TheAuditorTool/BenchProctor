# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def collect_record(request: Request, id: str):
    passage = request.path_params.get('id', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    def normalize(value):
        return value.strip()
    persona = normalize(passage)
    arr = np.array(json.loads(str(persona)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/collect_record/{id:path}", collect_record, methods=["POST"])
