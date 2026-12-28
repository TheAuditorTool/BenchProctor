# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap3
import os


async def cancel_workorders(request: Request):
    cell = request.query_params.get('id', '')
    clause_page = {'value': cell}
    data = clause_page.get('value', '')
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
