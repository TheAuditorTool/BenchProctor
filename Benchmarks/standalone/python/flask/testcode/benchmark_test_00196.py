# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import os
import secrets
from pydantic import create_model
from app_runtime import db


def review_payouts():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = f'{json_value!s}'
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return jsonify({'username': username}), 201
