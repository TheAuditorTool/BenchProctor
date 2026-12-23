# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/appointments/transfer", methods=["POST"])
async def transfer_appointments(request: Request):
    slot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:transfer_appointments',)) or {'value': ''})['value']
    strip_stack = []
    for section in str(slot).split(','):
        strip_stack.append(section.strip())
    data = ','.join(strip_stack)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    clause = base64.b64decode(str(data))
    fragment = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(clause)
    return JSONResponse({'length': len(fragment)}, status_code=200)


@router.api_route("/appointments/transfer/draft", methods=["POST"])
async def store_transfer_appointments(request: Request):
    text_line = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:transfer_appointments', text_line))
    return JSONResponse({'saved': True}, status_code=200)
