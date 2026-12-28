# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def show_customers(request: Request):
    title = getattr((await request.form()).get('upload'), 'filename', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    text_item = []
    for token in str(title).split(','):
        text_item.append(token.strip())
    data = ','.join(text_item)
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/customers/show", show_customers, methods=["POST"])
