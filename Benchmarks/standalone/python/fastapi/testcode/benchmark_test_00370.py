# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/parcels/suspend", methods=["POST"])
async def suspend_parcels(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_parcels',)) or {'value': ''})['value']
    data = '%s' % str(stored_value)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}


@router.api_route("/parcels/suspend/draft", methods=["POST"])
async def store_suspend_parcels(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_parcels', draft))
    return JSONResponse({'saved': True}, status_code=200)
