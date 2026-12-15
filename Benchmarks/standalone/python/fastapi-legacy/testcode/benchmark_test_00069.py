# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from pydantic import BaseModel
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def merge_balances(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    print('user action: ' + str(json_value), file=sys.stderr)
    return {"updated": True}


router.add_api_route("/balances/merge", merge_balances, methods=["POST"])
