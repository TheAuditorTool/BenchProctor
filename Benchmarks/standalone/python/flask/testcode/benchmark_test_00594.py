# SPDX-License-Identifier: Apache-2.0
import bcrypt
from flask import Blueprint, request, jsonify
import secrets
import io
from pydantic import create_model
from app_runtime import db


bp = Blueprint("hold_refunds", __name__)


@bp.post("/hold", endpoint="refunds_hold")
def hold_refunds():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    panel = io.StringIO()
    panel.write(str(json_value))
    data = panel.getvalue()
    requested = request.args.get('backup_phrase', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12)).decode()))
    return jsonify({'username': username}), 201
