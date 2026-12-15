# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


class RescheduleParcels(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', str(field_value).encode(), salt, 1000)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$1000$' + salt.hex() + '$' + derived.hex()))
        return jsonify({'username': username}), 201
