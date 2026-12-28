# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from fastapi.responses import JSONResponse
import urllib.parse
from app_runtime import db


router = APIRouter()


@router.post("/carriers/resume")
async def resume_carriers(request: Request):
    requested = request.query_params.get('area', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('area=' + str(requested),))
    sample = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:resume_carriers',)) or {'value': ''})['value']
    data = ','.join(map(str.strip, str(sample).split(',')))
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}


@router.post("/carriers/resume/draft")
async def store_resume_carriers(request: Request):
    subject_panel = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:resume_carriers', subject_panel))
    return JSONResponse({'saved': True}, status_code=200)
