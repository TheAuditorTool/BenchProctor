# SPDX-License-Identifier: Apache-2.0
import numpy as np
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("update_discounts", __name__)


@bp.post("/update", endpoint="discounts_update")
def update_discounts():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_discounts',)) or {'value': ''})['value']
    form = FormData(payload=stored_value)
    data = form.payload
    quantities = [int(q) for q in str(data).split(',')]
    exact = sum(quantities)
    if not -2147483648 <= exact <= 2147483647:
        return jsonify({'error': 'total too large'}), 400
    total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
    return jsonify({'total': int(total)}), 200


@bp.post("/update/draft")
def store_update_discounts():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_discounts', draft))
    return jsonify({'saved': True}), 200
