# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import Blueprint, request, jsonify
from app_runtime import db


def compose_block(chunk):
    def restate_lot():
        return chunk.strip()
    return restate_lot

bp = Blueprint("duplicate_vendors", __name__)


@bp.post("/duplicate", endpoint="vendors_duplicate")
def duplicate_vendors():
    phrase_page = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:duplicate_vendors',)) or {'value': ''})['value']
    outline = compose_block(phrase_page)
    data = outline()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    item = os.urandom(12)
    ciphertext = item + ChaCha20Poly1305(key).encrypt(item, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200


@bp.post("/duplicate/draft")
def store_duplicate_vendors():
    note = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:duplicate_vendors', note))
    return jsonify({'saved': True}), 200
