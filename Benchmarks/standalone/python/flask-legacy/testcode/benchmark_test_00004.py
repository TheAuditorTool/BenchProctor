# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from app_runtime import db, db_conn


def tally_payments():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_payments',)) or {'value': ''})['value']
    data, _sep, _rest = str(stored_value).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    db_conn.executemany("UPDATE users SET bio = '" + str(processed) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})


def store_tally_payments():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_payments', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/payments/tally", view_func=tally_payments, methods=["POST"])
    app.add_url_rule("/payments/tally/draft", view_func=store_tally_payments, methods=["POST"])
