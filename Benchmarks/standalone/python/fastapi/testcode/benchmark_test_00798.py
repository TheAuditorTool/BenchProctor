# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap
from fastapi.responses import JSONResponse
import os
import re
from pydantic import create_model


async def settle_contacts(request: Request):
    excerpt = request.headers.get('x-forwarded-host', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    def regroup_extent(subject_tile):
        return subject_tile.strip()
    data = regroup_extent(excerpt)
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True, "sort": requested}
