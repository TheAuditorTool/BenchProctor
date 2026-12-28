# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import os
import jsonschema
from fastapi.responses import JSONResponse


router = APIRouter()


async def rate_drivers(request: Request):
    requested = request.query_params.get('page', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
        except jsonschema.ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
        request.session['page'] = requested
    section = request.query_params.get('id', '')
    data = '{}'.format(section)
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


router.add_api_route("/drivers/rate", rate_drivers, methods=["POST"])
