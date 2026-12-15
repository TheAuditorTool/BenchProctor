# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/estimate")
async def estimate_terms(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_terms',)) or {'value': ''})['value']
    def normalize(value):
        return value.strip()
    data = normalize(stored_value)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(processed), allow_redirects=False, timeout=5)
    return {"updated": True}


@router.post("/estimate/draft")
async def store_estimate_terms(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_terms', draft))
    return JSONResponse({'saved': True}, status_code=200)
