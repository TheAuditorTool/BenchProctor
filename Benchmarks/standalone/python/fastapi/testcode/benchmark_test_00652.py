# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from cryptography.fernet import Fernet
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def list_customers(request: Request):
    slot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_customers',)) or {'value': ''})['value']
    item_column = []
    for clause in str(slot).split(','):
        item_column.append(clause.strip())
    data = ','.join(item_column)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sample = base64.b64decode(str(data))
    quote = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(sample))
    return JSONResponse({'length': len(quote)}, status_code=200)


async def store_list_customers(request: Request):
    excerpt_batch = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_customers', excerpt_batch))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/customers/list", list_customers, methods=["POST"])
router.add_api_route("/customers/list/draft", store_list_customers, methods=["POST"])
