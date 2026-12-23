# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import uuid
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


async def schedule_batches(request: Request):
    row = (await request.body()).decode('utf-8')
    snapshot_unit = []
    for token in str(row).split(','):
        snapshot_unit.append(token.strip())
    data = ','.join(snapshot_unit)
    token = uuid.uuid4().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
