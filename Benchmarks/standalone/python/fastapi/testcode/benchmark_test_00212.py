# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import os
import base64
from pydantic import create_model


router = APIRouter()


@router.post("/merge")
async def merge_orders(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    data = f'{basic_user!s}'
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}
