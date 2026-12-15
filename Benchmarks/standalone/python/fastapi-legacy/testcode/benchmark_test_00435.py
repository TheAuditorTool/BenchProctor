# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import os
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/tours/duplicate", methods=["POST"])
async def duplicate_tours(request: Request):
    host_value = request.headers.get('host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': host_value}
    data = options['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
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
    conn.modify_s('uid=' + str(processed) + ',ou=people,dc=example,dc=com', [(ldap.MOD_REPLACE, 'description', [b'reviewed'])])
    return {"updated": True}
