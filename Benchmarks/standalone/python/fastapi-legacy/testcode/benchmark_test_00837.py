# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
from fastapi.responses import JSONResponse
import os
import re
from pydantic import create_model


router = APIRouter()


@router.post("/reschedule")
async def reschedule_visits(request: Request):
    element = request.headers.get('x-custom-header', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    sample_lot = 'json' if str(element).lstrip().startswith('{') else 'text'
    match sample_lot:
        case 'json':
            data = str(element).strip()
        case _:
            data = str(element)
    requested = request.query_params.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True, "sort": requested}
