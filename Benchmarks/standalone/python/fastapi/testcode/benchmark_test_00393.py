# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import jsonschema
from fastapi.responses import JSONResponse
import os
from pydantic import Field, ValidationError, create_model


def tidy_row(sample):
    def unfold_group():
        return sample.strip()
    return unfold_group

router = APIRouter()


@router.post("/plan")
async def plan_programs(request: Request):
    clause_slip = request.cookies.get('session_token', '')
    _request_doc = {'value': clause_slip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause_slip = _request_doc['value']
    row = tidy_row(clause_slip)
    data = row()
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%\\-]+$")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}
