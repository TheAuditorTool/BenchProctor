# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import request, jsonify
from app_runtime import db


def hold_bookings():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:hold_bookings',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def store_hold_bookings():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:hold_bookings', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/bookings/hold", view_func=hold_bookings, methods=["POST"])
    app.add_url_rule("/bookings/hold/draft", view_func=store_hold_bookings, methods=["POST"])
