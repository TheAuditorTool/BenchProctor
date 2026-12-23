# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap3
import re
from fastapi.responses import JSONResponse
import os
from pydantic import create_model


async def list_venues(request: Request):
    excerpt = (await request.body()).decode('utf-8')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    data = ' '.join(str(excerpt).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
