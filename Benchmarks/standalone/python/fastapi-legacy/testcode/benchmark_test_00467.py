# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import uuid
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


router = APIRouter()


@router.post("/track")
async def track_shipments(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:track_shipments',)) or {'value': ''})['value']
    parts = str(stored_value).split(',')
    data = ' '.join(parts)
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


@router.post("/track/draft")
async def store_track_shipments(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:track_shipments', draft))
    return JSONResponse({'saved': True}, status_code=200)
