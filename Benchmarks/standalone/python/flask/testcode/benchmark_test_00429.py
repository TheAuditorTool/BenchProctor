# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify


def suspend_teams():
    ua_value = request.headers.get('User-Agent', '')
    data = str(ua_value).replace('\x00', '')
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    exec(str(processed))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/teams/suspend", view_func=suspend_teams, methods=["POST"])
