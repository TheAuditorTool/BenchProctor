# SPDX-License-Identifier: Apache-2.0
import hashlib
import bcrypt
from flask import Blueprint, request, jsonify
import os
import secrets
from pydantic import create_model
from app_runtime import db


bp = Blueprint("detail_installments", __name__)


@bp.post("/installments/detail")
def detail_installments():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = ' '.join(str(field_value).split())
    requested = request.args.get('backup_phrase', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12)).decode()))
    return jsonify({'username': username}), 201
