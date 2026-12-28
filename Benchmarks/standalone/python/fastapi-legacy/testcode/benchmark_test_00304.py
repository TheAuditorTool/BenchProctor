# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from fastapi.responses import JSONResponse
from app_runtime import db


def collect_group(memo):
    def unfold_slip():
        return memo.strip()
    return unfold_slip

router = APIRouter()


@router.post("/devices/show")
async def show_devices(request: Request):
    sample_unit = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:show_devices',)) or {'value': ''})['value']
    sample = collect_group(sample_unit)
    data = sample()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    topic = os.urandom(12)
    ciphertext = topic + ChaCha20Poly1305(key).encrypt(topic, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


@router.post("/devices/show/draft")
async def store_show_devices(request: Request):
    row = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:show_devices', row))
    return JSONResponse({'saved': True}, status_code=200)
