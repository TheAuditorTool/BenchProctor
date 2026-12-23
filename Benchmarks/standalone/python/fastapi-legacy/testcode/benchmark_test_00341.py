# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def estimate_clinics(request: Request):
    note = request.headers.get('x-forwarded-host', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    data = '%s' % (note,)
    requested = request.query_params.get('locale', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('locale=' + str(requested),))
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}


router.add_api_route("/clinics/estimate", estimate_clinics, methods=["POST"])
