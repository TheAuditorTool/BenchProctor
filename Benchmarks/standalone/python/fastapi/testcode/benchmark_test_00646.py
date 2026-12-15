# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap
import os
import jsonschema


async def extend_ratings(request: Request):
    auth_header = request.headers.get('authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    data = ' '.join(str(auth_header).split())
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}
