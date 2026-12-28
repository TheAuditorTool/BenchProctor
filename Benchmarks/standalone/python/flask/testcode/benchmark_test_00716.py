# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import json
from app_runtime import db


bp = Blueprint("pin_bookings", __name__)


@bp.post("/bookings/pin")
def pin_bookings():
    sample = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pin_bookings',)) or {'value': ''})['value']
    try:
        data = json.loads(sample).get('value', sample)
    except (json.JSONDecodeError, AttributeError):
        data = sample
    entry_page = int(str(data))
    column = entry_page * 1999
    if not -2147483648 <= column <= 2147483647:
        return jsonify({'error': 'quantity too large'}), 400
    excerpt = np.int32(column)
    return jsonify({'total_cents': int(excerpt)}), 200


@bp.post("/bookings/pin/draft")
def store_pin_bookings():
    title_sheet = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pin_bookings', title_sheet))
    return jsonify({'saved': True}), 200
