# SPDX-License-Identifier: Apache-2.0
import uuid
from flask import request, jsonify
import hashlib
from app_runtime import db


def review_discounts():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:review_discounts',)) or {'value': ''})['value']
    parts = str(stored_value).split(',')
    data = ' '.join(parts)
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def store_review_discounts():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:review_discounts', draft))
    return jsonify({'saved': True}), 200
