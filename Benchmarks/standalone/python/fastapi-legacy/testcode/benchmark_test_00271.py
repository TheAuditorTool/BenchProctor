# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import json
from app_runtime import db


router = APIRouter()


async def archive_fulfillments(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:archive_fulfillments',)) or {'value': ''})['value']
    try:
        data = json.loads(stored_value).get('value', stored_value)
    except (json.JSONDecodeError, AttributeError):
        data = stored_value
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp


async def store_archive_fulfillments(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:archive_fulfillments', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/fulfillments/archive", archive_fulfillments, methods=["POST"])
router.add_api_route("/fulfillments/archive/draft", store_archive_fulfillments, methods=["POST"])
