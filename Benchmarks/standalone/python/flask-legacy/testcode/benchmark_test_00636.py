# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from flask import request, jsonify
import secrets
import re
from pydantic import create_model
from app_runtime import db


class ReopenEstimates(MethodView):
    def post(self):
        requested = request.args.get('backup_phrase', '')
        if requested:
            salt = os.urandom(16)
            derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
        field_value = request.form.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        data = re.fullmatch(r'(.*)', str(field_value), re.DOTALL).group(1)
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
        return jsonify({'username': username}), 201
