# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import hashlib
from app_runtime import db


bp = Blueprint("hold_bookings", __name__)


@bp.post("/hold", endpoint="bookings_hold")
def hold_bookings():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:hold_bookings',)) or {'value': ''})['value']
    parts = str(stored_value).split(',')
    data = ' '.join(parts)
    token = os.urandom(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


@bp.post("/hold/draft")
def store_hold_bookings():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:hold_bookings', draft))
    return jsonify({'saved': True}), 200
