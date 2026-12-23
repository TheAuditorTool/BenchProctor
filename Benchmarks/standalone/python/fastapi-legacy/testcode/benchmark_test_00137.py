# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap3
import os
import jsonschema


async def hold_shipments(request: Request):
    card = request.headers.get('user-agent', '')
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    data = '{}'.format(card)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
