# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import make_response
from flask import request, jsonify


def cancel_products():
    xml_value = request.get_data(as_text=True)
    cookie = SimpleCookie()
    cookie['session'] = str(xml_value)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', cookie['session'].OutputString())
    return resp


def init_app(app):
    app.add_url_rule("/products/cancel", view_func=cancel_products, methods=["POST"])
