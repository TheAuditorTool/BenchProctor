# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
from fastapi.responses import JSONResponse
import os
import functools
from pydantic import Field, ValidationError, create_model


router = APIRouter()


@router.post("/reassign")
async def reassign_ratings(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    assemble = functools.partial(''.join, [str(forwarded_host)])
    data = assemble()
    page = request.query_params.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True, "page": page}
