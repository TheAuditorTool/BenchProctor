# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
import io
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/programs/notify")
async def notify_programs(request: Request):
    requested = request.query_params.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('locale=' + str(requested),))
    sample = request.headers.get('user-agent', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(sample))
    data = buffer.getvalue()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}
