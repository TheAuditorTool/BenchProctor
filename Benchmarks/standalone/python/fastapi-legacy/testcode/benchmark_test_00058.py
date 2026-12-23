# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
import jsonschema


async def estimate_transfers(request: Request):
    block = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    draft_block = 'json' if str(block).lstrip().startswith('{') else 'text'
    match draft_block:
        case 'json':
            data = str(block).strip()
        case _:
            data = str(block)
    requested = request.query_params.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True, "locale": requested}
