# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap3
import os
from pydantic import create_model


async def create_locations(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    match {'value': tag_header}:
        case {'value': data}:
            pass
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
