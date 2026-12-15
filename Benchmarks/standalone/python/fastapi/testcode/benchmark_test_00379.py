# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
from fastapi.responses import JSONResponse
import os
import re
from pydantic import create_model


router = APIRouter()


async def restore_stores(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    match {'value': forwarded_host}:
        case {'value': data}:
            pass
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(processed) + ')', attributes=['cn'])
    return {"updated": True}


router.add_api_route("/stores/restore", restore_stores, methods=["POST"])
