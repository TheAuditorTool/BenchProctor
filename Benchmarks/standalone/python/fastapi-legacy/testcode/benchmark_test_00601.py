# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import subprocess
from pydantic import Field, ValidationError, create_model


class GazetteBatch(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/suspend")
async def suspend_devices(request: Request, req: GazetteBatch):
    phrase = req.payload
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9_.%]+\\Z")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return {"updated": True}
