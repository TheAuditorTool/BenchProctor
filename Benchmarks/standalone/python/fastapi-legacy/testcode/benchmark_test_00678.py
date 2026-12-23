# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
import functools
import jsonschema


router = APIRouter()


@router.api_route("/allocations/publish", methods=["POST"])
async def publish_allocations(request: Request):
    note = request.headers.get('referer', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    element_unit = functools.partial(''.join, [str(note)])
    data = element_unit()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}
