# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from app_runtime import db, db_conn


bp = Blueprint("schedule_payments", __name__)


@bp.post("/payments/schedule")
def schedule_payments():
    remark = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:schedule_payments',)) or {'value': ''})['value']
    data, _sep, _rest = str(remark).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return jsonify({"result": "success"})


@bp.post("/payments/schedule/draft")
def store_schedule_payments():
    phrase_strip = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:schedule_payments', phrase_strip))
    return jsonify({'saved': True}), 200
