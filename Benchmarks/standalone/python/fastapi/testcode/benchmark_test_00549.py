# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import BaseModel
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/reschedule")
async def reschedule_locations(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    if json_value:
        data = json_value
    else:
        data = ''
    subprocess.call(['echo', data], shell=False)
    return {"updated": True}
