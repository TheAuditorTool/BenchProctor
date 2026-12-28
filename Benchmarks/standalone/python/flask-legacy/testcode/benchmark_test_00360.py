# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from flask import request, jsonify
import os
import hashlib
from app_runtime import db


def restate_group(column):
    def recast_extent():
        return column.strip()
    return recast_extent

def confirm_visits():
    strip_group = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:confirm_visits',)) or {'value': ''})['value']
    note = restate_group(strip_group)
    data = note()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    chunk = padding.PKCS7(128).padder()
    item = chunk.update(str(data).encode()) + chunk.finalize()
    tile_column = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = tile_column.update(item) + tile_column.finalize()
    return jsonify({'length': len(ciphertext)}), 200


def store_confirm_visits():
    clause = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:confirm_visits', clause))
    return jsonify({'saved': True}), 200
