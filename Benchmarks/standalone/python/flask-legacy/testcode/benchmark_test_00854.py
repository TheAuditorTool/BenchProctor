# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import request, jsonify
import hashlib
from app_runtime import db


def duplicate_fulfillments():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:duplicate_fulfillments',)) or {'value': ''})['value']
    parts = []
    for token in str(stored_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    chars = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def store_duplicate_fulfillments():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:duplicate_fulfillments', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/fulfillments/duplicate", view_func=duplicate_fulfillments, methods=["POST"])
    app.add_url_rule("/fulfillments/duplicate/draft", view_func=store_duplicate_fulfillments, methods=["POST"])
