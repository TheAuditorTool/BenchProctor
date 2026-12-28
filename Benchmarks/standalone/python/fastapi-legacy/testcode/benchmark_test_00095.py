# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from fastapi.responses import JSONResponse
import os
import hashlib
from app_runtime import db


def lay_batch(page):
    def recast_sheet():
        return page.strip()
    return recast_sheet

async def list_menus(request: Request):
    subject_extent = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_menus',)) or {'value': ''})['value']
    element = lay_batch(subject_extent)
    data = element()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    row = padding.PKCS7(128).padder()
    sample = row.update(str(data).encode()) + row.finalize()
    draft_line = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = draft_line.update(sample) + draft_line.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


async def store_list_menus(request: Request):
    outline_group = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_menus', outline_group))
    return JSONResponse({'saved': True}, status_code=200)
