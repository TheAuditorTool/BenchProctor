# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap
import os
from pydantic import create_model


async def review_deposits(request: Request):
    chunk = (await request.form()).get('multipart_field', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = ' '.join(str(chunk).split())
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}
