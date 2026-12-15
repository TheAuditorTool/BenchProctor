# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("lock_pickups", __name__)


@bp.post("/lock", endpoint="pickups_lock")
def lock_pickups():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_pickups',)) or {'value': ''})['value']
    match {'value': stored_value}:
        case {'value': data}:
            pass
    try:
        _bounded = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    processed = _bounded
    requested = int(processed)
    allocated = min(requested + 1, 2147483647)
    return jsonify({'allocated': allocated}), 200


@bp.post("/lock/draft")
def store_lock_pickups():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_pickups', draft))
    return jsonify({'saved': True}), 200
