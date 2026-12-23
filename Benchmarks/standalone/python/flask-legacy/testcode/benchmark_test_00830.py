# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify


def suspend_visits():
    requested = request.args.get('tab', 'summary')
    caption = request.headers.get('Authorization', '')
    data = caption if caption else 'default'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp


def init_app(app):
    app.add_url_rule("/visits/suspend", view_func=suspend_visits, methods=["POST"])
