# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
from fastapi.responses import JSONResponse
import os
import re
from pydantic import create_model


router = APIRouter()


@router.post("/benefits/batch")
async def batch_benefits(request: Request):
    origin_value = request.headers.get('origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data, _sep, _rest = str(origin_value).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(processed) + ')', attributes=['cn'])
    return {"updated": True}
