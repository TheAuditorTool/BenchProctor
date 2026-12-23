# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap
import jsonschema
from fastapi.responses import JSONResponse
import os
import re
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def reopen_accounts(request: Request):
    requested = request.query_params.get('offset', '0')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    request.session['offset'] = requested
    detail = getattr((await request.form()).get('upload'), 'filename', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    _request_value.set(detail)
    data = _request_value.get()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}
