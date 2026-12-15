# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/rank")
async def rank_carts(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    def values(item):
        yield item
    data = next(values(json_value))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
