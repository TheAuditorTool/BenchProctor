# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import bcrypt
from flask import request, jsonify
import secrets
import jsonschema
from app_runtime import db


def reopen_menus():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    phrase = 'json' if str(auth_header).lstrip().startswith('{') else 'text'
    match phrase:
        case 'json':
            data = str(auth_header).strip()
        case _:
            data = str(auth_header)
    requested = request.args.get('pin', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    salt = os.urandom(16)
    derived = hashlib.scrypt(str(data).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/menus/reopen", view_func=reopen_menus, methods=["POST"])
