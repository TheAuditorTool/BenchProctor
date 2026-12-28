# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import jsonschema
from fastapi.responses import JSONResponse
import os


router = APIRouter()


@router.post("/extend")
async def extend_reviews(request: Request):
    requested = request.query_params.get('per_page', '25')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    request.session['per_page'] = requested
    cell = request.headers.get('referer', '')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    if cell:
        data = cell
    else:
        data = ''
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}
