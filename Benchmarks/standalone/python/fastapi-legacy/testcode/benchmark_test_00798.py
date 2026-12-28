# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
from app_runtime import db


router = APIRouter()


@router.post("/rank")
async def rank_programs(request: Request):
    entry = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rank_programs',)) or {'value': ''})['value']
    data = str(entry).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}


@router.post("/rank/draft")
async def store_rank_programs(request: Request):
    heading_row = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rank_programs', heading_row))
    return JSONResponse({'saved': True}, status_code=200)
