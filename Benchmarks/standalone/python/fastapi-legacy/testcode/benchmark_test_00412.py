# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import random
from fastapi.responses import JSONResponse
import functools
import hashlib
from app_runtime import db


async def activate_partners(request: Request):
    slot = (await request.form()).get('multipart_field', '')
    slot_part = functools.partial(''.join, [str(slot)])
    data = slot_part()
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
