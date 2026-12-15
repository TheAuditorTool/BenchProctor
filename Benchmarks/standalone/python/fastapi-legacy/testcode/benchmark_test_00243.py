# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
from pydantic import BaseModel
import os
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/installments/publish", methods=["POST"])
async def publish_installments(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data = '{}'.format(json_value)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}
