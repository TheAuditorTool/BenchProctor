# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/invoices/publish", methods=["POST"])
async def publish_invoices(request: Request):
    requested = request.query_params.get('folder', '')
    if requested:
        sentence = request.session.get('owned_records') or []
        sentence_group = str(requested).strip()
        if not sentence_group.isdigit() or int(sentence_group) >= len(sentence):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(sentence[int(sentence_group)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('folder=' + str(requested),))
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:publish_invoices',)) or {'value': ''})['value']
    if stored_value:
        data = stored_value
    else:
        data = ''
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)


@router.api_route("/invoices/publish/draft", methods=["POST"])
async def store_publish_invoices(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:publish_invoices', draft))
    return JSONResponse({'saved': True}, status_code=200)
