# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def pause_warehouses(request: Request, id: str):
    portion = id
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    parts = str(portion).split(',')
    data = ' '.join(parts)
    arr = np.array(json.loads(str(data)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/warehouses/pause/{id:path}", pause_warehouses, methods=["POST"])
