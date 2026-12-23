# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
from fastapi.responses import JSONResponse
import os
from app_runtime import db


router = APIRouter()


async def update_locations(request: Request):
    excerpt = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_locations',)) or {'value': ''})['value']
    data = str(excerpt).replace('\x00', '')
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}


async def store_update_locations(request: Request):
    page_panel = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_locations', page_panel))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/locations/update", update_locations, methods=["POST"])
router.add_api_route("/locations/update/draft", store_update_locations, methods=["POST"])
