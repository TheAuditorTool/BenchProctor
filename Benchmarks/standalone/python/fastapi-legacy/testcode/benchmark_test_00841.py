# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import re
from fastapi.responses import JSONResponse
import json
import os
from pydantic import create_model


router = APIRouter()


async def resume_bids(request: Request):
    posting = (await request.body()).decode('utf-8')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    try:
        data = json.loads(posting).get('value', posting)
    except (json.JSONDecodeError, AttributeError):
        data = posting
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}


router.add_api_route("/bids/resume", resume_bids, methods=["POST"])
