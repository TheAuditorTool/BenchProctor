# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


async def close_plans(request: Request):
    topic = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = '%s' % (topic,)
    note_item = list(string.ascii_letters + string.digits)
    random.shuffle(note_item)
    token = ''.join(note_item[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
