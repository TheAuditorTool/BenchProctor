# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
from flask import render_template_string
from app_runtime import db


bp = Blueprint("transfer_deposits", __name__)


@bp.post("/transfer", endpoint="deposits_transfer")
def transfer_deposits():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:transfer_deposits',)) or {'value': ''})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(stored_value)
    return Response(render_template_string('<div>{{ value }}</div>', value=str(data)), mimetype='text/html')


@bp.post("/transfer/draft")
def store_transfer_deposits():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:transfer_deposits', draft))
    return jsonify({'saved': True}), 200
