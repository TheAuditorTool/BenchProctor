# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


def update_pickups():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = ' '.join(str(field_value).split())
    salt = os.urandom(16)
    hasher = hashlib.sha3_256(salt)
    hasher.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hasher.hexdigest()))
    return jsonify({'username': username}), 201
