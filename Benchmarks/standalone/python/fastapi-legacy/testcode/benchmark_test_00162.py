# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
from pydantic import create_model


router = APIRouter()


async def summarize_memberships(request: Request):
    posting = (await request.form()).get('multipart_field', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    data = ' '.join(str(posting).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}


router.add_api_route("/memberships/summarize", summarize_memberships, methods=["POST"])
