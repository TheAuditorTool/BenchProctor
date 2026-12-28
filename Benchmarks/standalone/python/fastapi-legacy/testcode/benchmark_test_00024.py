# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
from fastapi.responses import JSONResponse
import os
from pydantic import Field, ValidationError, create_model


router = APIRouter()


@router.post("/archive")
async def archive_rewards(request: Request):
    requested = request.query_params.get('page', '')
    if requested:
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%\\-]+\\Z")))(value=str(requested))
        except ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
        request.session['page'] = requested
    listing = request.query_params.get('id', '')
    gather_line = lambda slot_part: slot_part.strip()
    data = gather_line(listing)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}
