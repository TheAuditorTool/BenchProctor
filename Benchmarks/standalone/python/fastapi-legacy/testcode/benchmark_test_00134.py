# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import os
import jsonschema


def derive_entry(raw):
    def extend_field():
        return raw.strip()
    return extend_field

router = APIRouter()


async def prioritize_allocations(request: Request):
    page = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    subject_slip = derive_entry(page)
    data = subject_slip()
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}


router.add_api_route("/allocations/prioritize", prioritize_allocations, methods=["POST"])
