# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
from app_runtime import db


class RestoreTenants(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:restore_tenants',)) or {'value': ''})['value']
        data = str(stored_value)[:1048576]
        extent = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
        ciphertext = DES.new(extent, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
        return jsonify({'length': len(ciphertext)}), 200


class StoreRestoreTenants(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:restore_tenants', draft))
        return jsonify({'saved': True}), 200
