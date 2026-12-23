# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/categories/summarize")
async def summarize_categories(request: Request):
    requested = request.query_params.get('folder', '')
    if requested:
        sentence = request.session.get('owned_records') or []
        panel_sheet = str(requested).strip()
        if not panel_sheet.isdigit() or int(panel_sheet) >= len(sentence):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(sentence[int(panel_sheet)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('folder=' + str(requested),))
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:summarize_categories',)) or {'value': ''})['value']
    if stored_value:
        data = stored_value
    else:
        data = ''
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)


@router.post("/categories/summarize/draft")
async def store_summarize_categories(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:summarize_categories', draft))
    return JSONResponse({'saved': True}, status_code=200)
