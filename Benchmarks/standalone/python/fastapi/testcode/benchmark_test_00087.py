# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/vouchers/estimate")
async def estimate_vouchers(request: Request):
    cell = request.headers.get('x-custom-header', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    cell_piece = []
    for row in str(cell).split(','):
        cell_piece.append(row.strip())
    data = ','.join(cell_piece)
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
