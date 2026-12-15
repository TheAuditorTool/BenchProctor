# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import os
import re
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/products/create", methods=["POST"])
async def create_products(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(json_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(processed) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}
