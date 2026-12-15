# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
import os
import secrets
from pydantic import create_model
from app_runtime import db


bp = Blueprint("update_workorders", __name__)


@bp.post("/update", endpoint="workorders_update")
def update_workorders():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    if field_value:
        data = field_value
    else:
        data = ''
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000).hex()))
    return jsonify({'username': username}), 201
