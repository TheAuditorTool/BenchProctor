# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import re
from fastapi.responses import JSONResponse
import os
from pydantic import create_model


router = APIRouter()


@router.post("/review")
async def review_rewards(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    data = f'{tag_header!s}'
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(processed) + ')', attributes=['cn'])
    return {"updated": True}
