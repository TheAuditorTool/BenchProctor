# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
from fastapi.responses import JSONResponse
import json
import os
import re
from pydantic import create_model


router = APIRouter()


@router.post("/summarize")
async def summarize_shifts(request: Request):
    notice = (await request.body()).decode('utf-8')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    try:
        data = json.loads(notice).get('value', notice)
    except (json.JSONDecodeError, AttributeError):
        data = notice
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
