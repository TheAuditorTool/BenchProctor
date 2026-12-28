# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import base64
from fastapi.responses import JSONResponse
import json
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/discounts/list", methods=["POST"])
async def list_discounts(request: Request):
    summary = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    segment_part = list(str(summary).split(','))
    block = []
    while segment_part:
        block.append(segment_part.pop(0).strip())
    data = ','.join(block)
    field = list(base64.b32encode(os.urandom(20)).decode())
    token = ''.join(field)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
