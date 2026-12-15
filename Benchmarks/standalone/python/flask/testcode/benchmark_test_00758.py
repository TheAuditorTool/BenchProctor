# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import functools
from app_runtime import db


bp = Blueprint("reconcile_plans", __name__)


@bp.post("/reconcile", endpoint="plans_reconcile")
def reconcile_plans():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_plans',)) or {'value': ''})['value']
    assemble = functools.partial(''.join, [str(stored_value)])
    data = assemble()
    items = str(data).split(',')
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200


@bp.post("/reconcile/draft")
def store_reconcile_plans():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_plans', draft))
    return jsonify({'saved': True}), 200
