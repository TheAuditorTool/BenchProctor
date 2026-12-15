# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/submit")
async def submit_memberships(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    def values(item):
        yield item
    data = next(values(upload_name))
    items = str(data).split(',')
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)
