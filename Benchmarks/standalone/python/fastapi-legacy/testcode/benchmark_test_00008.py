# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import os


router = APIRouter()


async def finalize_contacts(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    parts = str(xml_value).split(',')
    data = ' '.join(parts)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}


router.add_api_route("/contacts/finalize", finalize_contacts, methods=["POST"])
