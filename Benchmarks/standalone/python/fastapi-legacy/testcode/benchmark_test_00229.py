# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import os
import base64
from pydantic import create_model


router = APIRouter()


@router.post("/prioritize")
async def prioritize_projects(request: Request):
    entry = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    data = ' '.join(str(entry).split())
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
