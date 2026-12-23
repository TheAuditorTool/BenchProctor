# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
import jsonschema


router = APIRouter()


@router.api_route("/products/show", methods=["POST"])
async def show_products(request: Request):
    posting = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    quote_unit = 'json' if str(posting).lstrip().startswith('{') else 'text'
    match quote_unit:
        case 'json':
            data = str(posting).strip()
        case _:
            data = str(posting)
    requested = request.query_params.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True, "locale": requested}
