# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import request, jsonify
from app_runtime import db


class ReviewAppointments(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:review_appointments',)) or {'value': ''})['value']
        gather_item = lambda slot: slot.strip()
        data = gather_item(stored_value)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        blob = base64.b64decode(str(data))
        plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
        return jsonify({'length': len(plaintext)}), 200


class StoreReviewAppointments(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:review_appointments', draft))
        return jsonify({'saved': True}), 200
