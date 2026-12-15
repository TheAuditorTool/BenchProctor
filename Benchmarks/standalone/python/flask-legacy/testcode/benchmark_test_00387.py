# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import make_response
from flask import request, jsonify
from app_runtime import db


def pause_customers():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pause_customers',)) or {'value': ''})['value']
    data = f'{stored_value!s}'
    cookie = SimpleCookie()
    cookie['__Secure-session'] = str(data)
    cookie['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', cookie['__Secure-session'].OutputString())
    return resp


def store_pause_customers():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pause_customers', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/customers/pause", view_func=pause_customers, methods=["POST"])
    app.add_url_rule("/customers/pause/draft", view_func=store_pause_customers, methods=["POST"])
