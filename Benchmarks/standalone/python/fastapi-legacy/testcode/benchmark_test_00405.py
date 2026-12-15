# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import os
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def schedule_bids(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data = str(json_value)[:1048576]
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True, "page": page}


router.add_api_route("/bids/schedule", schedule_bids, methods=["POST"])
