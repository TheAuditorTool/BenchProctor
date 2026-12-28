# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import jsonschema
from fastapi.responses import JSONResponse
import os


router = APIRouter()


@router.post("/visits/unlock")
async def unlock_visits(request: Request):
    draft = request.headers.get('referer', '')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    try:
        jsonschema.validate(str(draft), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(draft) + ')')
    return {"updated": True}
