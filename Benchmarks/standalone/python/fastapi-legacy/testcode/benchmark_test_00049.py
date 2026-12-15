# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import os


router = APIRouter()


@router.post("/settle")
async def settle_channels(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    options = {'value': '', 'mode': 'plain'} | {'value': xml_value}
    data = options['value']
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}
