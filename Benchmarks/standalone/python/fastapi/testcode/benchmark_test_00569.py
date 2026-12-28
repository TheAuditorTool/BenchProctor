# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import JSONResponse
import hashlib
import io
from pydantic import create_model
from app_runtime import db


async def review_forecasts(request: Request):
    content = ((await request.form()).getlist('tags') or [''])[0]
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    remark_item = io.StringIO()
    remark_item.write(str(content))
    data = remark_item.getvalue()
    token = '%032x' % int.from_bytes(os.urandom(16), 'big')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
