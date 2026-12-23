# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from flask import Blueprint, request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


bp = Blueprint("track_devices", __name__)


@bp.post("/devices/track")
def track_devices():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    piece = {'value': json_value}
    data = piece.get('value', '')
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 1000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$1000$' + salt.hex() + '$' + derived.hex()))
    return jsonify({'username': username}), 201
