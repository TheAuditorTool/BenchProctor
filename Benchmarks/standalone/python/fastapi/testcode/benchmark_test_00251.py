# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


async def split_prices(request: Request):
    section = getattr((await request.form()).get('upload'), 'filename', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = '%s' % (section,)
    clause_slip = list(string.ascii_letters + string.digits)
    random.shuffle(clause_slip)
    token = ''.join(clause_slip[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
