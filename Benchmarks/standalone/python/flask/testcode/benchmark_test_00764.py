# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import hmac
import os
import base64
import bcrypt
from flask import request, jsonify
import secrets
import re
from pydantic import create_model
from app_runtime import db


class ArchiveBookings(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        data = re.fullmatch(r'(.*)', str(json_value), re.DOTALL).group(1)
        requested = request.args.get('recovery_code', '')
        if requested:
            password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
        with open('/run/secrets/password_pepper', 'rb') as fh:
            pepper = fh.read().strip()
        peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
        salt = os.urandom(16)
        derived = hashlib.scrypt(base64.b64encode(peppered.digest()), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
        return jsonify({'username': username}), 201
