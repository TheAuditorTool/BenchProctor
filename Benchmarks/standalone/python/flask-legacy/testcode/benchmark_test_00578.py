# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
import bcrypt
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db
import contextvars


outline_card: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class ReassignSegments(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        outline_card.set(field_value)
        data = outline_card.get()
        requested = request.args.get('recovery_code', '')
        if requested:
            password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
        salt = os.urandom(16)
        fragment = hashlib.sha3_256(salt)
        fragment.update(str(data).encode())
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + fragment.hexdigest()))
        return jsonify({'username': username}), 201
