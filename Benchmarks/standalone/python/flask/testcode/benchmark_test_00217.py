# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from pydantic import create_model


def reserve_surveys():
    origin_value = request.headers.get('Origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data = [item for item in [origin_value, None] if item is not None][0]
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    if match is not None:
        domain = match.group(1)
        return jsonify({'domain': domain}), 200
    else:
        return jsonify({'error': 'not an email address'}), 400
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/surveys/reserve", view_func=reserve_surveys, methods=["POST"])
