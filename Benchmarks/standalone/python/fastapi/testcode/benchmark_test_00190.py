# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jwt
from app_runtime import db


router = APIRouter()


@router.post("/plans/track")
async def track_plans(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:track_plans',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


@router.post("/plans/track/draft")
async def store_track_plans(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:track_plans', draft))
    return JSONResponse({'saved': True}, status_code=200)
