# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/submit")
async def submit_courses(request: Request):
    requested = request.query_params.get('member', 'nobody')
    requested = subprocess.run(['id', '-u', '--', requested], capture_output=True, check=False).returncode == 0
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('member=' + str(requested),))
    paragraph = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:submit_courses',)) or {'value': ''})['value']
    data = ' '.join(str(paragraph).split())
    subprocess.run(['echo', data], shell=False)
    return {"updated": True}


@router.post("/submit/draft")
async def store_submit_courses(request: Request):
    card_lot = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:submit_courses', card_lot))
    return JSONResponse({'saved': True}, status_code=200)
