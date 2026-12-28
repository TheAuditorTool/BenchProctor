# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap
import os
from fastapi.responses import JSONResponse
import io
from pydantic import Field, ValidationError, create_model


async def tally_projects(request: Request):
    row = (request.headers.getlist('x-tag') or [''])[0]
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    buffer = io.StringIO()
    buffer.write(str(row))
    data = buffer.getvalue()
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%\\-]+$")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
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
    return {"updated": True}
