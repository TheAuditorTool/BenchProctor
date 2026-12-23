# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
from fastapi.responses import JSONResponse
import os
import re
import jsonschema


router = APIRouter()


@router.post("/tenants/estimate")
async def estimate_tenants(request: Request):
    posting = request.headers.get('accept', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    data = str(posting).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}
