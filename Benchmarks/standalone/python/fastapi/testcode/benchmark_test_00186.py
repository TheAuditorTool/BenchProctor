# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/courses/list")
async def list_courses(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_courses',)) or {'value': ''})['value']
    data = '{}'.format(stored_value)
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}


@router.post("/courses/list/draft")
async def store_list_courses(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_courses', draft))
    return JSONResponse({'saved': True}, status_code=200)
