# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/itineraries/summarize")
async def summarize_itineraries(request: Request):
    note = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:summarize_itineraries',)) or {'value': ''})['value']
    data, fragment_page, outline = str(note).partition('\x00')
    portion = json.loads(data)
    return JSONResponse({'parsed': str(portion)}, status_code=200)


@router.post("/itineraries/summarize/draft")
async def store_summarize_itineraries(request: Request):
    sheet = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:summarize_itineraries', sheet))
    return JSONResponse({'saved': True}, status_code=200)
