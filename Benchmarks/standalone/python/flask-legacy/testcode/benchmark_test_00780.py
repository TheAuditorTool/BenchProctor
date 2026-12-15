# SPDX-License-Identifier: Apache-2.0
import secrets
import string
from flask import Blueprint, request, jsonify
import hashlib
from app_runtime import db


bp = Blueprint("extend_expenses", __name__)


@bp.post("/expenses/extend")
def extend_expenses():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:extend_expenses',)) or {'value': ''})['value']
    parts = []
    for token in str(stored_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    chars = [secrets.choice(string.ascii_letters + string.digits) for _ in range(32)]
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


@bp.post("/expenses/extend/draft")
def store_extend_expenses():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:extend_expenses', draft))
    return jsonify({'saved': True}), 200
