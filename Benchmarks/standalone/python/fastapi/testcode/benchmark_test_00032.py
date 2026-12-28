# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import random
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


async def assign_seasons(request: Request):
    sample = request.headers.get('host', '')
    data = '%s' % (sample,)
    token = '%06d' % random.SystemRandom().randrange(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
