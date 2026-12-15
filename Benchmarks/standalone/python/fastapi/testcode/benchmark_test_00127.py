# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
from fastapi.responses import JSONResponse
import os
from app_runtime import db


router = APIRouter()


@router.api_route("/branches/rate", methods=["POST"])
async def rate_branches(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rate_branches',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}


@router.api_route("/branches/rate/draft", methods=["POST"])
async def store_rate_branches(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rate_branches', draft))
    return JSONResponse({'saved': True}, status_code=200)
