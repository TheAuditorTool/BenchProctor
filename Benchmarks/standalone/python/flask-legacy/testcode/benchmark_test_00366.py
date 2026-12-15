# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("pin_workorders", __name__)


@bp.post("/pin", endpoint="workorders_pin")
def pin_workorders():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pin_workorders',)) or {'value': ''})['value']
    parts = []
    for token in str(stored_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    return '', 302, {'Location': str(data)}


@bp.post("/pin/draft")
def store_pin_workorders():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pin_workorders', draft))
    return jsonify({'saved': True}), 200
