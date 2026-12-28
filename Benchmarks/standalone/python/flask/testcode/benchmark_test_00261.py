# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import bcrypt
from flask import request, jsonify
import secrets
import jsonschema
from app_runtime import db


def restore_articles():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    notice = 'json' if str(auth_header).lstrip().startswith('{') else 'text'
    match notice:
        case 'json':
            data = str(auth_header).strip()
        case _:
            data = str(auth_header)
    requested = request.args.get('pin', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    salt = os.urandom(16)
    extent_row = hashlib.sha3_256(salt)
    extent_row.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + extent_row.hexdigest()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/articles/restore", view_func=restore_articles, methods=["POST"])
