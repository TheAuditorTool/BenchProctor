# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jwt
from pydantic import create_model


def assign_lessons():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    claims = jwt.decode(str(ua_value), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/lessons/assign", view_func=assign_lessons, methods=["POST"])
