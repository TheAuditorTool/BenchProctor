# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
import jsonschema


router = APIRouter()


async def split_rewards(request: Request):
    piece = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    subject_slip = {'value': piece}
    data = subject_slip.get('value', '')
    requested = request.query_params.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['order_by'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}


router.add_api_route("/rewards/split", split_rewards, methods=["POST"])
