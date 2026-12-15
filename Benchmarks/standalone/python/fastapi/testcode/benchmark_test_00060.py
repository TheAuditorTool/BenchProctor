# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.post("/clinics/prioritize")
async def prioritize_clinics(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:prioritize_clinics',)) or {'value': ''})['value']
    match {'value': stored_value}:
        case {'value': data}:
            pass
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return {"updated": True}


@router.post("/clinics/prioritize/draft")
async def store_prioritize_clinics(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:prioritize_clinics', draft))
    return JSONResponse({'saved': True}, status_code=200)
