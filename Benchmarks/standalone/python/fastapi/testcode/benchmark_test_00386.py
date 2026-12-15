# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

async def split_tasks(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data = ' '.join(str(json_value).split())
    items = str(data).split(',')
    exact = len(items)
    if not 0 <= exact <= 32767:
        return JSONResponse({'error': 'too many items'}, status_code=400)
    count = np.int16(exact)
    return JSONResponse({'count': int(count)}, status_code=200)
