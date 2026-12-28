# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/warehouses/notify", methods=["POST"])
async def notify_warehouses(request: Request):
    item = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:notify_warehouses',)) or {'value': ''})['value']
    data = str(item).replace('\x00', '')
    heading_page = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    card = heading_page.get(str(data))
    if card is not None:
        value = card.upper()
        return JSONResponse({'plan': value}, status_code=200)
    else:
        return JSONResponse({'error': 'unknown plan'}, status_code=404)
    return {"updated": True}


@router.api_route("/warehouses/notify/draft", methods=["POST"])
async def store_notify_warehouses(request: Request):
    fragment = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:notify_warehouses', fragment))
    return JSONResponse({'saved': True}, status_code=200)
