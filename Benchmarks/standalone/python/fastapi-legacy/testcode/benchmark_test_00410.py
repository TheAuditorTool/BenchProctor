# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import re
from fastapi import Form
from fastapi.responses import JSONResponse
import os


router = APIRouter()


@router.post("/rank")
async def rank_projects(request: Request, field: str = Form('')):
    listing = field
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", listing):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(listing) + ')', attributes=['cn'])
    return {"updated": True}
