# SPDX-License-Identifier: Apache-2.0
import bcrypt
import hashlib
import os
import base64
from flask import request, jsonify
import secrets
import jsonschema
from app_runtime import db


def publish_programs():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    data = base64.b64decode(auth_header).decode('utf-8', 'ignore')
    requested = request.args.get('backup_phrase', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/programs/publish", view_func=publish_programs, methods=["POST"])
