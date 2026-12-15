# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import json
from pydantic import BaseModel
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/hold")
async def hold_leases(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data = json.loads(json_value).get('value', '')
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}
