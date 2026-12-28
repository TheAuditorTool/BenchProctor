# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
from fastapi.responses import JSONResponse
import os
import re
from pydantic import create_model


router = APIRouter()


@router.post("/reconcile")
async def reconcile_warehouses(request: Request):
    cell = getattr((await request.form()).get('upload'), 'filename', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data, tile_piece, row = str(cell).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
