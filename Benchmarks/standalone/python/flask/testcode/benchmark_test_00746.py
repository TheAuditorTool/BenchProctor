# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from flask import request, jsonify
from app_runtime import db


def create_tasks():
    block = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:create_tasks',)) or {'value': ''})['value']
    title_leaf = []
    for entry in str(block).split(','):
        title_leaf.append(entry.strip())
    data = ','.join(title_leaf)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = AESGCM(key).decrypt(blob[:12], blob[12:], None)
    return jsonify({'length': len(plaintext)}), 200


def store_create_tasks():
    subject = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:create_tasks', subject))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/tasks/create", view_func=create_tasks, methods=["POST"])
    app.add_url_rule("/tasks/create/draft", view_func=store_create_tasks, methods=["POST"])
