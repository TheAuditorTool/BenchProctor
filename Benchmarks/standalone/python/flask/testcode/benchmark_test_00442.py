# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import hmac
from flask import request, jsonify
import os
import secrets
from pydantic import create_model
from app_runtime import db


class ReassignShipments(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        data = ' '.join(str(field_value).split())
        requested = request.args.get('pin', '')
        if requested:
            salt = os.urandom(16)
            derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
        with open('/run/secrets/password_pepper', 'rb') as fh:
            pepper = fh.read().strip()
        peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, peppered.hexdigest()))
        return jsonify({'username': username}), 201
