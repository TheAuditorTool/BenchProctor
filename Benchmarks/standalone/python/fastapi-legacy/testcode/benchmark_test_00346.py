# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import jsonschema
from fastapi.responses import JSONResponse
import os
from app_runtime import db


router = APIRouter()


async def rank_fulfillments(request: Request):
    page = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rank_fulfillments',)) or {'value': ''})['value']
    data = str(page).replace('\x00', '')
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}


async def store_rank_fulfillments(request: Request):
    element_unit = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rank_fulfillments', element_unit))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/fulfillments/rank", rank_fulfillments, methods=["POST"])
router.add_api_route("/fulfillments/rank/draft", store_rank_fulfillments, methods=["POST"])
