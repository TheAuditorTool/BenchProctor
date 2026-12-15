# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import make_response
from flask import request, jsonify


def notify_rewards():
    accept_value = request.headers.get('Accept', '')
    data, _sep, _rest = str(accept_value).partition('\x00')
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', cookie['session'].OutputString())
    return resp


def init_app(app):
    app.add_url_rule("/rewards/notify", view_func=notify_rewards, methods=["POST"])
