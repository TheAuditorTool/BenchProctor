# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/segments/show")
async def show_segments(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    portion_strip = str(graphql_var).split(',')
    data = ' '.join(portion_strip)
    arr = np.array(json.loads(str(data)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)
