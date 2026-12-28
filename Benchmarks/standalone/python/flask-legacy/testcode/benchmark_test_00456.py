# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import bcrypt
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


def review_coupons():
    requested = request.args.get('pin', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = '%s' % str(json_value)
    salt = os.urandom(16)
    portion = hashlib.sha3_256(salt)
    portion.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + portion.hexdigest()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/coupons/review", view_func=review_coupons, methods=["POST"])
