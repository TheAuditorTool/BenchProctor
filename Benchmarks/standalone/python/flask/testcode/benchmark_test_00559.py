# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jwt


def create_agreements():
    cookie_value = request.cookies.get('session_token', '')
    parts = str(cookie_value).split(',')
    data = ' '.join(parts)
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/agreements/create", view_func=create_agreements, methods=["POST"])
