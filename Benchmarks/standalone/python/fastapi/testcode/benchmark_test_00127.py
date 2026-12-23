# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import jsonschema


router = APIRouter()


@router.post("/rank")
async def rank_clinics(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(user_id)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
