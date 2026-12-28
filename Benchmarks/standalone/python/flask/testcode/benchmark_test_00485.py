# SPDX-License-Identifier: Apache-2.0
import hashlib
import bcrypt
from flask import Blueprint, request, jsonify
import os
import secrets
import io
from pydantic import create_model
from app_runtime import db


bp = Blueprint("summarize_campaigns", __name__)


@bp.post("/campaigns/summarize")
def summarize_campaigns():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    notice = io.StringIO()
    notice.write(str(json_value))
    data = notice.getvalue()
    requested = request.args.get('backup_phrase', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return jsonify({'username': username}), 201
