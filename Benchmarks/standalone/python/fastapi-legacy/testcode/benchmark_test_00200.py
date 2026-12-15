# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import os
import jsonschema
from pydantic import Field, ValidationError, create_model


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/timesheets/submit", methods=["POST"])
async def submit_timesheets(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data = '%s' % str(json_value)
    page = request.query_params.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True, "page": page}
