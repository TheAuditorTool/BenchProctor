# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
from pydantic import Field, ValidationError, create_model


async def cancel_positions(request: Request):
    section = request.headers.get('x-forwarded-host', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    requested = request.query_params.get('channel', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['channel'] = requested
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%\\-]+\\Z")))(value=str(section))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(section) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}
