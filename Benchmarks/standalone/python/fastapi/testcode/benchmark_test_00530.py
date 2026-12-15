# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/positions/list", methods=["POST"])
async def list_positions(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_positions',)) or {'value': ''})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': stored_value}
    data = options['value']
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    processed = target
    return RedirectResponse(url=str(processed))


@router.api_route("/positions/list/draft", methods=["POST"])
async def store_list_positions(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_positions', draft))
    return JSONResponse({'saved': True}, status_code=200)
