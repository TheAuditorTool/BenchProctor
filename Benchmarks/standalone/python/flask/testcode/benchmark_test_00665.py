# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


def extend_appointments():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = '%s' % (json_value,)
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, peppered.hexdigest()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/appointments/extend", view_func=extend_appointments, methods=["POST"])
