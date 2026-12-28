# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap3
import re
from fastapi.responses import JSONResponse
import os
import jsonschema


async def cancel_positions(request: Request):
    summary = request.headers.get('accept', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    prepare_panel = lambda caption_card: caption_card.strip()
    data = prepare_panel(summary)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
