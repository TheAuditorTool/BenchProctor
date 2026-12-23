# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import jsonschema
from fastapi.responses import JSONResponse
import os
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/update")
async def update_trainings(request: Request):
    column = request.headers.get('x-forwarded-host', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    _request_value.set(column)
    data = _request_value.get()
    requested = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True, "page": requested}
