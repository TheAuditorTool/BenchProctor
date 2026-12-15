# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def submit_payouts():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:submit_payouts',)) or {'value': ''})['value']
    reader = make_reader(stored_value)
    data = reader()
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    exec(str(processed))
    return jsonify({"result": "success"})


def store_submit_payouts():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:submit_payouts', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/payouts/submit", view_func=submit_payouts, methods=["POST"])
    app.add_url_rule("/payouts/submit/draft", view_func=store_submit_payouts, methods=["POST"])
