# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import random
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


async def restore_registrations(request: Request):
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    def normalize(value):
        return value.strip()
    data = normalize(ua_value)
    token = '%032x' % random.getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
