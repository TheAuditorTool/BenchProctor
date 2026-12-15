# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
from flask import request, jsonify
import os
import secrets
import base64
from pydantic import create_model
from app_runtime import db


def rate_listings():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = json_value if json_value else 'default'
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', base64.b64encode(peppered.digest()), salt, 600000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/listings/rate", view_func=rate_listings, methods=["POST"])
