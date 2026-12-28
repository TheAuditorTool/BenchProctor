# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
import jsonschema
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model


class JournalGroup(BaseModel):
    payload: str = ''

async def submit_refunds(request: Request, req: JournalGroup):
    cell = req.payload
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    data = ' '.join(str(cell).split())
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9_.%]+\\Z")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}
