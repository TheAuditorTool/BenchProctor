# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
from fastapi.responses import JSONResponse
import os
import re
from pydantic import create_model


router = APIRouter()


@router.post("/pause")
async def pause_products(request: Request):
    summary = request.headers.get('x-forwarded-host', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    def derive_page(item_strip):
        return item_strip.strip()
    data = derive_page(summary)
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True, "sort": requested}
