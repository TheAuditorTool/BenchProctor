# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


class ScrollPart:
    def __init__(self, snapshot):
        self._raw = snapshot
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def update_clinics(request: Request):
    clause_group = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = ScrollPart(clause_group).value
    strip = list(string.ascii_letters + string.digits)
    random.shuffle(strip)
    token = ''.join(strip[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
