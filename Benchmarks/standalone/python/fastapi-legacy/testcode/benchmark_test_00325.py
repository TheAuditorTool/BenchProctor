# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import os
import re
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/price")
async def price_portfolios(request: Request):
    requested = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    posting = request.headers.get('x-custom-header', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    data = re.fullmatch(r'(.*)', str(posting), re.DOTALL).group(1)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    bind_dn = os.environ.get('LDAP_BIND_DN', '')
    try:
        with open('/run/secrets/ldap_bind_password') as fh:
            bind_password = fh.read().removesuffix('\n')
    except OSError:
        bind_password = ''
    if not bind_dn or not bind_password:
        return JSONResponse({'error': 'directory credentials are not configured'}, status_code=503)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.simple_bind_s(bind_dn, bind_password)
    conn.modify_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', [(ldap.MOD_REPLACE, 'description', [b'reviewed'])])
    return {"updated": True, "page": requested}
