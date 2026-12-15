# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import re
from fastapi.responses import JSONResponse
import os
import jsonschema


router = APIRouter()


async def split_trainings(request: Request):
    auth_header = request.headers.get('authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    data = ' '.join(str(auth_header).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(processed) + ')', attributes=['cn'])
    return {"updated": True}


router.add_api_route("/trainings/split", split_trainings, methods=["POST"])
