# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
import functools
from pydantic import create_model


router = APIRouter()


@router.post("/rosters/confirm")
async def confirm_rosters(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    assemble = functools.partial(''.join, [str(header_value)])
    data = assemble()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(processed) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}
