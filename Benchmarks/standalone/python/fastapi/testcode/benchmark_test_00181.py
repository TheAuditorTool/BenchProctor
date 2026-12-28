# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap
import os
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


async def extend_assets(request: Request):
    summary = request.headers.get('x-custom-header', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    section_entry = []
    for excerpt in str(summary).split(','):
        section_entry.append(excerpt.strip())
    data = ','.join(section_entry)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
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
    return {"updated": True}
