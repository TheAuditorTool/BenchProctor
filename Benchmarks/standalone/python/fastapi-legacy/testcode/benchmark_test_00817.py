# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import random
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import hashlib
import io
from app_runtime import db


class PortfolioBlock(BaseModel):
    payload: str = ''

async def estimate_deliveries(request: Request, req: PortfolioBlock):
    sample = req.payload
    sentence_field = io.StringIO()
    sentence_field.write(str(sample))
    data = sentence_field.getvalue()
    token = '%064x' % random.SystemRandom().getrandbits(256)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
