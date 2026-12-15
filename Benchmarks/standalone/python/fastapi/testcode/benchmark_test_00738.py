# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import os
import base64
from pydantic import create_model


router = APIRouter()


async def publish_products(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    parts = []
    for token in str(basic_user).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}


router.add_api_route("/products/publish", publish_products, methods=["POST"])
