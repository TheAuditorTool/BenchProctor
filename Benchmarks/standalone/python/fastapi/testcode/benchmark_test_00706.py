# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import random
from fastapi.responses import JSONResponse
import json
import hashlib
from pydantic import create_model
from app_runtime import db


async def tally_appointments(request: Request):
    piece = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    data = piece if piece else 'default'
    token = '%032x' % random.SystemRandom().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
