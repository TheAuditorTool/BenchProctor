# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("tally_invoices", __name__)


@bp.post("/tally", endpoint="invoices_tally")
def tally_invoices():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_invoices',)) or {'value': ''})['value']
    data = '{}'.format(stored_value)
    items = str(data).split(',')
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200


@bp.post("/tally/draft")
def store_tally_invoices():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_invoices', draft))
    return jsonify({'saved': True}), 200
