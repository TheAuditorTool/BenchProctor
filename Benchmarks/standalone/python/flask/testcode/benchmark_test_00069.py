# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from flask import request, jsonify
from app_runtime import db


class RateTours(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rate_tours',)) or {'value': ''})['value']
        data = ' '.join(str(stored_value).split())
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        fragment = os.urandom(12)
        ciphertext = fragment + AESGCM(key).encrypt(fragment, str(data).encode(), None)
        return jsonify({'length': len(ciphertext)}), 200


class StoreRateTours(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rate_tours', draft))
        return jsonify({'saved': True}), 200
