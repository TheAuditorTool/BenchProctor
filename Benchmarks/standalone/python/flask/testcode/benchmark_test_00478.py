# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


def finalize_badges():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    def normalize(value):
        return value.strip()
    data = normalize(json_value)
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/badges/finalize", view_func=finalize_badges, methods=["POST"])
