# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/plan")
async def plan_shipments(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:plan_shipments',)) or {'value': ''})['value']
    data = '{}'.format(stored_value)
    owned_records = request.session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    processed = str(owned_records[int(position)])
    ids = [item.strip() for item in str(processed).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)


@router.post("/plan/draft")
async def store_plan_shipments(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:plan_shipments', draft))
    return JSONResponse({'saved': True}, status_code=200)
