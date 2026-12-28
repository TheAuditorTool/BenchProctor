# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import re
from fastapi.responses import JSONResponse
import os
import io
from pydantic import create_model


router = APIRouter()


@router.post("/quotes/publish")
async def publish_quotes(request: Request):
    row = (await request.form()).get('multipart_field', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    buffer = io.StringIO()
    buffer.write(str(row))
    data = buffer.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
