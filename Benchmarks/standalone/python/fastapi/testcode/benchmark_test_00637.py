# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


async def unlock_tenants(request: Request):
    piece = request.query_params.get('id', '')
    data = str(piece)[:1048576]
    token = '%06d' % (int.from_bytes(os.urandom(8), 'big') % 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
