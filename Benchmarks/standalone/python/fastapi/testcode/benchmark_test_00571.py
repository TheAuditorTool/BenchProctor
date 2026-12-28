# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import random
import string
from fastapi.responses import JSONResponse
import json
import hashlib
from pydantic import create_model
from app_runtime import db


async def cancel_terms(request: Request):
    content = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    item_panel = list(str(content).split(','))
    field = []
    while item_panel:
        field.append(item_panel.pop(0).strip())
    data = ','.join(field)
    caption = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(caption)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
