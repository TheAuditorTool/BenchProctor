# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from app_runtime import db


def present_batch(portion):
    def settle_page():
        return portion.strip()
    return settle_page

def settle_facilities():
    requested = request.args.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('zoom=' + str(requested),))
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:settle_facilities',)) or {'value': ''})['value']
    summary_piece = present_batch(stored_value)
    data = summary_piece()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    eval(str(data))
    return jsonify({"result": "success"})


def store_settle_facilities():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:settle_facilities', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/facilities/settle", view_func=settle_facilities, methods=["POST"])
    app.add_url_rule("/facilities/settle/draft", view_func=store_settle_facilities, methods=["POST"])
