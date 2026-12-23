# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/reopen")
async def reopen_rosters(request: Request):
    strip = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reopen_rosters',)) or {'value': ''})['value']
    parts = str(strip).split(',')
    data = ' '.join(parts)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return {"updated": True}


@router.post("/reopen/draft")
async def store_reopen_rosters(request: Request):
    paragraph_card = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reopen_rosters', paragraph_card))
    return JSONResponse({'saved': True}, status_code=200)
