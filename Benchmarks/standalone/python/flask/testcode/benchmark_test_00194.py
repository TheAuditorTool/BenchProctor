# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
from flask import request, jsonify
import os
import hashlib
from app_runtime import db


def suspend_facilities():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_facilities',)) or {'value': ''})['value']
    data = ' '.join(str(stored_value).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    panel = ARC4(key)
    row_entry = Cipher(panel, mode=None).encryptor()
    ciphertext = row_entry.update(str(data).encode()) + row_entry.finalize()
    return jsonify({'length': len(ciphertext)}), 200


def store_suspend_facilities():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_facilities', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/facilities/suspend", view_func=suspend_facilities, methods=["POST"])
    app.add_url_rule("/facilities/suspend/draft", view_func=store_suspend_facilities, methods=["POST"])
