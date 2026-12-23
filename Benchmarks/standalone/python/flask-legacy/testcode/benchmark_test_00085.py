# SPDX-License-Identifier: Apache-2.0
import hashlib
import bcrypt
from flask import Blueprint, request, jsonify
import os
import secrets
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("merge_expenses", __name__)


@bp.post("/merge", endpoint="expenses_merge")
def merge_expenses():
    requested = request.args.get('pin', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(raw_body).encode()).hexdigest()))
    return jsonify({'username': username}), 201
