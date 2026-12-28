# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import re
from fastapi.responses import JSONResponse
import os


router = APIRouter()


async def review_venues(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    entry = []
    for piece_line in str(tag_value).split(','):
        entry.append(piece_line.strip())
    data = ','.join(entry)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}


router.add_api_route("/venues/review", review_venues, methods=["POST"])
