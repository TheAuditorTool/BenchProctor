# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import re
from fastapi.responses import JSONResponse
import os
from app_runtime import db
import contextvars


roster_page: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/shifts/rate")
async def rate_shifts(request: Request):
    requested = request.query_params.get('locale', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    chunk = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rate_shifts',)) or {'value': ''})['value']
    roster_page.set(chunk)
    data = roster_page.get()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True, "locale": requested}


@router.post("/shifts/rate/draft")
async def store_rate_shifts(request: Request):
    remark_batch = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rate_shifts', remark_batch))
    return JSONResponse({'saved': True}, status_code=200)
