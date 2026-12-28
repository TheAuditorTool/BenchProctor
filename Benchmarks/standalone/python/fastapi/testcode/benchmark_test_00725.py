# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
import base64
from pydantic import create_model


async def create_discounts(request: Request):
    segment = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    match {'value': segment}:
        case {'value': data}:
            pass
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}
