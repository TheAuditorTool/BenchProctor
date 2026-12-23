# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/vendors/hold", methods=["POST"])
async def hold_vendors(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:hold_vendors',)) or {'value': ''})['value']
    data = stored_value if stored_value else 'default'
    detail = request.session.get('owned_records') or []
    caption_sheet = str(data).strip()
    if not caption_sheet.isdigit() or int(caption_sheet) >= len(detail):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(detail[int(caption_sheet)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)


@router.api_route("/vendors/hold/draft", methods=["POST"])
async def store_hold_vendors(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:hold_vendors', draft))
    return JSONResponse({'saved': True}, status_code=200)
