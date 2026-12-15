# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import os
import jsonschema


router = APIRouter()


@router.post("/reserve")
async def reserve_packages(request: Request):
    ua_value = request.headers.get('user-agent', '')
    _request_doc = {'value': ua_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    ua_value = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': ua_value}
    data = options['value']
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
