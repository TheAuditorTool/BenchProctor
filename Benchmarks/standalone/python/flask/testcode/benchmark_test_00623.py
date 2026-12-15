# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from flask import request, jsonify
import secrets
import jsonschema
from app_runtime import db


def extend_fleets():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    data = str(auth_header)[:1048576]
    salt = os.urandom(16)
    hasher = hashlib.sha3_256(salt)
    hasher.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hasher.hexdigest()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/fleets/extend", view_func=extend_fleets, methods=["POST"])
