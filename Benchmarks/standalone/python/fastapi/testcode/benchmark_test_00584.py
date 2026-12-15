# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from app_runtime import db


async def lock_fulfillments(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_fulfillments',)) or {'value': ''})['value']
    def normalize(value):
        return value.strip()
    data = normalize(stored_value)
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return JSONResponse({'plan': value}, status_code=200)


async def store_lock_fulfillments(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_fulfillments', draft))
    return JSONResponse({'saved': True}, status_code=200)
