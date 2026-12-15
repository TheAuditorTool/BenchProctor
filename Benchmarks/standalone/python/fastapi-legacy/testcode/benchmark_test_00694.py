# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/shipments/review")
async def review_shipments(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data = json_value if json_value else 'default'
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    processed = data
    os.popen('ls -l -- ' + str(processed)).read()
    return {"updated": True}
