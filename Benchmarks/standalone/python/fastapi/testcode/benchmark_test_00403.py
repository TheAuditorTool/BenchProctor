# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
from fastapi.responses import JSONResponse
import os
import re


router = APIRouter()


@router.post("/cancel")
async def cancel_articles(request: Request):
    sample = (await request.body()).decode('utf-8')
    data = '%s' % (sample,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}
