# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap
import os
import jsonschema


async def reschedule_articles(request: Request):
    summary = request.headers.get('referer', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(summary) + ')')
    return {"updated": True}
