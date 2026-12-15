# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from flask import Blueprint, request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


bp = Blueprint("activate_events", __name__)


@bp.post("/activate", endpoint="events_activate")
def activate_events():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = '%s' % str(json_value)
    salt = os.urandom(16)
    hasher = hashlib.sha3_256(salt)
    hasher.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hasher.hexdigest()))
    return jsonify({'username': username}), 201
