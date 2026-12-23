# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import os
from fastapi import Form
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model


router = APIRouter()


@router.api_route("/reviews/extend", methods=["POST"])
async def extend_reviews(request: Request, field: str = Form('')):
    excerpt = field
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%\\-]+$")))(value=str(excerpt))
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
    conn.modify_s('uid=' + str(excerpt) + ',ou=people,dc=example,dc=com', [(ldap.MOD_REPLACE, 'description', [b'reviewed'])])
    return {"updated": True}
