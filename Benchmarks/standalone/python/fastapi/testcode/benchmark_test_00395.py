# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap
import jsonschema
from fastapi.responses import JSONResponse
import os
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def assign_facilities(request: Request):
    requested = request.query_params.get('offset', '0')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    request.session['offset'] = requested
    summary = getattr((await request.form()).get('upload'), 'filename', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    _request_value.set(summary)
    data = _request_value.get()
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}
