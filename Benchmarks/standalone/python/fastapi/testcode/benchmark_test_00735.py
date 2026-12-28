# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
from fastapi.responses import JSONResponse
import os
import hashlib
from app_runtime import db


router = APIRouter()


@router.post("/itineraries/hold")
async def hold_itineraries(request: Request):
    piece = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:hold_itineraries',)) or {'value': ''})['value']
    data = ' '.join(str(piece).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    subject_page = ARC4(key)
    caption = Cipher(subject_page, mode=None).encryptor()
    ciphertext = caption.update(str(data).encode()) + caption.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


@router.post("/itineraries/hold/draft")
async def store_hold_itineraries(request: Request):
    posting = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:hold_itineraries', posting))
    return JSONResponse({'saved': True}, status_code=200)
