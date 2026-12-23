# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("show_budgets", __name__)


@bp.post("/budgets/show")
def show_budgets():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:show_budgets',)) or {'value': ''})['value']
    data = stored_value if stored_value else 'default'
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200


@bp.post("/budgets/show/draft")
def store_show_budgets():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:show_budgets', draft))
    return jsonify({'saved': True}), 200
