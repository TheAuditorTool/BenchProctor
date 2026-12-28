# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


async def confirm_deliveries(request: Request):
    passage = getattr((await request.form()).get('upload'), 'filename', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    match {'value': passage}:
        case {'value': data}:
            pass
    token = os.urandom(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
