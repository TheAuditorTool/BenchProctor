# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import jsonschema
import re
from fastapi.responses import JSONResponse
import os
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/pickups/list", methods=["POST"])
async def list_pickups(request: Request):
    posting = request.headers.get('x-forwarded-host', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    data = '%s' % (posting,)
    requested = request.query_params.get('locale', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('locale=' + str(requested),))
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}
