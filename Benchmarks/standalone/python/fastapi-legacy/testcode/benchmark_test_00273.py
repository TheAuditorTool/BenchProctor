# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap3
import re
from fastapi.responses import JSONResponse
import os
from pydantic import Field, ValidationError, create_model


async def submit_periods(request: Request):
    card = request.headers.get('x-forwarded-host', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    draft_line = 'json' if str(card).lstrip().startswith('{') else 'text'
    match draft_line:
        case 'json':
            data = str(card).strip()
        case _:
            data = str(card)
    requested = request.query_params.get('per_page', '')
    if requested:
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%\\-]+\\Z")))(value=str(requested))
        except ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True, "per_page": requested}
