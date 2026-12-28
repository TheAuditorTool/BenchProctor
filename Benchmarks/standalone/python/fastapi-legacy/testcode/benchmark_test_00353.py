# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import os


router = APIRouter()


async def lock_segments(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    page = []
    for card_item in str(tag_value).split(','):
        page.append(card_item.strip())
    data = ','.join(page)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}


router.add_api_route("/segments/lock", lock_segments, methods=["POST"])
