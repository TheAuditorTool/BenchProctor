# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
import os
import functools
import secrets
from pydantic import create_model
from app_runtime import db


class ReassignCarriers(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        assemble = functools.partial(''.join, [str(json_value)])
        data = assemble()
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
        return jsonify({'username': username}), 201
