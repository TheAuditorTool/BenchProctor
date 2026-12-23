# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
from app_runtime import db


router = APIRouter()


@router.post("/submit")
async def submit_purchases(request: Request):
    detail = ((await request.form()).getlist('tags') or [''])[0]
    fragment_leaf = list(str(detail).split(','))
    sample = []
    while fragment_leaf:
        sample.append(fragment_leaf.pop(0).strip())
    data = ','.join(sample)
    requested = request.query_params.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('view=' + str(requested),))
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}
