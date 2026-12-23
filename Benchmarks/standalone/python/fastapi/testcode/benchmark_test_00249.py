# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import re
from fastapi.responses import JSONResponse
import os
from pydantic import create_model


router = APIRouter()


@router.api_route("/claims/update", methods=["POST"])
async def update_claims(request: Request):
    entry = request.headers.get('x-forwarded-host', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    if entry:
        data = entry
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
