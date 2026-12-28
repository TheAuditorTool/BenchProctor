# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("submit_reviews", __name__)


@bp.post("/submit", endpoint="reviews_submit")
def submit_reviews():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:submit_reviews',)) or {'value': ''})['value']
    condense_tile = lambda text: text.strip()
    data = condense_tile(stored_value)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ChaCha20Poly1305(key).decrypt(blob[:12], blob[12:], None)
    return jsonify({'length': len(plaintext)}), 200


@bp.post("/submit/draft")
def store_submit_reviews():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:submit_reviews', draft))
    return jsonify({'saved': True}), 200
