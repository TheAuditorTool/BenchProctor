# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import re
from fastapi.responses import JSONResponse
import os


router = APIRouter()


@router.post("/create")
async def create_tickets(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    def resolve_page(entry):
        return entry.strip()
    data = resolve_page(tag_value)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
