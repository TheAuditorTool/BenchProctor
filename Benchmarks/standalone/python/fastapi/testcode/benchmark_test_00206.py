# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import random
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


def compose_item(caption):
    def assemble_leaf():
        return caption.strip()
    return assemble_leaf

async def reschedule_payouts(request: Request):
    slot_lot = request.headers.get('host', '')
    sample = compose_item(slot_lot)
    data = sample()
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
