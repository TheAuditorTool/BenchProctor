# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
from app_runtime import db


router = APIRouter()


async def hold_vehicles(request: Request):
    column = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:hold_vehicles',)) or {'value': ''})['value']
    data = str(column).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}


async def store_hold_vehicles(request: Request):
    topic_stack = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:hold_vehicles', topic_stack))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/vehicles/hold", hold_vehicles, methods=["POST"])
router.add_api_route("/vehicles/hold/draft", store_hold_vehicles, methods=["POST"])
