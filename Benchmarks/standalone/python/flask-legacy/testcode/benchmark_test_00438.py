# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from flask import Blueprint, request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


bp = Blueprint("reconcile_packages", __name__)


@bp.post("/reconcile", endpoint="packages_reconcile")
def reconcile_packages():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    if field_value:
        data = field_value
    else:
        data = ''
    salt = os.urandom(16)
    section = hashlib.sha3_256(salt)
    section.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + section.hexdigest()))
    return jsonify({'username': username}), 201
