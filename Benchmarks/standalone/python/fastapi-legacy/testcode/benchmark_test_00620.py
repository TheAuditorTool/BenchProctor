# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import re
from fastapi.responses import JSONResponse
import os
from app_runtime import db
import contextvars


agenda_column: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/review")
async def review_pickups(request: Request):
    requested = request.query_params.get('locale', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    block = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:review_pickups',)) or {'value': ''})['value']
    agenda_column.set(block)
    data = agenda_column.get()
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True, "locale": requested}


@router.post("/review/draft")
async def store_review_pickups(request: Request):
    chunk_block = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:review_pickups', chunk_block))
    return JSONResponse({'saved': True}, status_code=200)
