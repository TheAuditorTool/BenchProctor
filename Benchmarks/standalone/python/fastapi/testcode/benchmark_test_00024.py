# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import os
from pydantic import create_model


router = APIRouter()


async def split_branches(request: Request):
    detail = request.headers.get('x-forwarded-host', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    if detail:
        data = detail
    else:
        data = ''
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}


router.add_api_route("/branches/split", split_branches, methods=["POST"])
