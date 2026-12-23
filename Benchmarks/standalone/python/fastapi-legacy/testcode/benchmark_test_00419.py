# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import json
import os
import io
import jsonschema


router = APIRouter()


async def schedule_parcels(request: Request):
    notice = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    entry_stack = io.StringIO()
    entry_stack.write(str(notice))
    data = entry_stack.getvalue()
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}


router.add_api_route("/parcels/schedule", schedule_parcels, methods=["POST"])
