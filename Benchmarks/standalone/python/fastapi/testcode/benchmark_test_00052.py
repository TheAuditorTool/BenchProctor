# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import os
from pydantic import create_model


router = APIRouter()


@router.post("/loans/duplicate")
async def duplicate_loans(request: Request):
    excerpt = getattr((await request.form()).get('upload'), 'filename', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    data, block_extent, row = str(excerpt).partition('\x00')
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
