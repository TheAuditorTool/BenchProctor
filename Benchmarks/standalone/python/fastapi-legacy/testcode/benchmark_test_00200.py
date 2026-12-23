# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/transfers/reopen", methods=["POST"])
async def reopen_transfers(request: Request):
    posting = request.headers.get('x-forwarded-host', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    chunk_block = {'value': '', 'mode': 'plain'} | {'value': posting}
    data = chunk_block['value']
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
