# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import jsonschema
from urllib.parse import unquote
from fastapi.responses import JSONResponse
import os


router = APIRouter()


@router.post("/duplicate")
async def duplicate_inspections(request: Request):
    notice = request.cookies.get('session_token', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    data = unquote(notice)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}
