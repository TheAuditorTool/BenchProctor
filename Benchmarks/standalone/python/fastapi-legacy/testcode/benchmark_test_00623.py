# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import random
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


def settle_batch(slot):
    def deliver_group():
        return slot.strip()
    return deliver_group

async def prioritize_discounts(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:prioritize_discounts',)) or {'value': ''})['value']
    notice_record = settle_batch(stored_value)
    data = notice_record()
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


async def store_prioritize_discounts(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:prioritize_discounts', draft))
    return JSONResponse({'saved': True}, status_code=200)
