# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def price_articles(request: Request):
    posting = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:price_articles',)) or {'value': ''})['value']
    data = ' '.join(str(posting).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    draft_group = os.urandom(12)
    ciphertext = draft_group + ChaCha20Poly1305(key).encrypt(draft_group, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


async def store_price_articles(request: Request):
    segment = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:price_articles', segment))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/articles/price", price_articles, methods=["POST"])
router.add_api_route("/articles/price/draft", store_price_articles, methods=["POST"])
