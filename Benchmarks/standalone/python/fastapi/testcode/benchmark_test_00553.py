# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from fastapi.responses import JSONResponse
import urllib.parse
from app_runtime import db


router = APIRouter()


@router.post("/finalize")
async def finalize_listings(request: Request):
    requested = request.query_params.get('area', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('area=' + str(requested),))
    paragraph = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:finalize_listings',)) or {'value': ''})['value']
    data = ','.join(map(str.strip, str(paragraph).split(',')))
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}


@router.post("/finalize/draft")
async def store_finalize_listings(request: Request):
    item_row = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:finalize_listings', item_row))
    return JSONResponse({'saved': True}, status_code=200)
