# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


def tally_tasks():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': field_value}
    data = options['value']
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, peppered.hexdigest()))
    return jsonify({'username': username}), 201
