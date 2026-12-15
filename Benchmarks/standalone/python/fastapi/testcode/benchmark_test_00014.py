# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/locations/reopen", methods=["POST"])
async def reopen_locations(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    kind = 'json' if str(json_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(json_value).strip()
        case _:
            data = str(json_value)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
