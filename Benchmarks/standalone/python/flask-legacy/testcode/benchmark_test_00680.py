# SPDX-License-Identifier: Apache-2.0
import html
from flask import request, jsonify
from app_runtime import db


def split_bookings():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:split_bookings',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}


def store_split_bookings():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:split_bookings', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/bookings/split", view_func=split_bookings, methods=["POST"])
    app.add_url_rule("/bookings/split/draft", view_func=store_split_bookings, methods=["POST"])
