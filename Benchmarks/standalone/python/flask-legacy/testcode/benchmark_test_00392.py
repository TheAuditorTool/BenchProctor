# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import bcrypt
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


def confirm_kits():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = '{}'.format(field_value)
    requested = request.args.get('recovery_code', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    salt = os.urandom(16)
    derived = hashlib.scrypt(str(data).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/kits/confirm", view_func=confirm_kits, methods=["POST"])
