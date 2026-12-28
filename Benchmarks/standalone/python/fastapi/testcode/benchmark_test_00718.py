# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/prioritize")
async def prioritize_vehicles(request: Request):
    segment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:prioritize_vehicles',)) or {'value': ''})['value']
    condense_block = lambda item_card: item_card.strip()
    data = condense_block(segment)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return JSONResponse({'length': len(plaintext)}, status_code=200)


@router.post("/prioritize/draft")
async def store_prioritize_vehicles(request: Request):
    excerpt = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:prioritize_vehicles', excerpt))
    return JSONResponse({'saved': True}, status_code=200)
