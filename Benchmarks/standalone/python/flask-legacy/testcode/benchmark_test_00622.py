# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import hmac
import bcrypt
import base64
from flask import request, jsonify
import functools
import secrets
from pydantic import create_model
from app_runtime import db


class TrackAppointments(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        piece = functools.partial(''.join, [str(json_value)])
        data = piece()
        with open('/run/secrets/password_pepper', 'rb') as fh:
            pepper = fh.read().strip()
        peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
        password_hash = bcrypt.hashpw(base64.b64encode(peppered.digest()), bcrypt.gensalt(rounds=12))
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
        return jsonify({'username': username}), 201
