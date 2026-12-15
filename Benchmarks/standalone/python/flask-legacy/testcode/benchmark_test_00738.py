# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from app_runtime import db


def prioritize_warranties():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:prioritize_warranties',)) or {'value': ''})['value']
    data = '{}'.format(stored_value)
    eval(str(data))
    return jsonify({"result": "success"})


def store_prioritize_warranties():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:prioritize_warranties', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/warranties/prioritize", view_func=prioritize_warranties, methods=["POST"])
    app.add_url_rule("/warranties/prioritize/draft", view_func=store_prioritize_warranties, methods=["POST"])
