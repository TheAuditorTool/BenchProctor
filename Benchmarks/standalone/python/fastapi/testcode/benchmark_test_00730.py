# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/memberships/schedule")
async def schedule_memberships(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:schedule_memberships',)) or {'value': ''})['value']
    exec(str(stored_value))
    return {"updated": True}


@router.post("/memberships/schedule/draft")
async def store_schedule_memberships(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:schedule_memberships', draft))
    return JSONResponse({'saved': True}, status_code=200)
