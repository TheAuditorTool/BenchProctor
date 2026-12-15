# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import bleach
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def close_suppliers(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:close_suppliers',)) or {'value': ''})['value']
    data = ' '.join(str(stored_value).split())
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    processed = bleach.clean(data)
    fragment = lxml.html.fragment_fromstring('<div>' + str(processed) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


async def store_close_suppliers(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:close_suppliers', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/suppliers/close", close_suppliers, methods=["POST"])
router.add_api_route("/suppliers/close/draft", store_close_suppliers, methods=["POST"])
