# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from flask import Blueprint, request, jsonify
import secrets
import jsonschema
from app_runtime import db


bp = Blueprint("update_seasons", __name__)


@bp.post("/seasons/update")
def update_seasons():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    data = str(auth_header).replace('\x00', '')
    salt = os.urandom(16)
    summary = hashlib.sha3_256(salt)
    summary.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + summary.hexdigest()))
    return jsonify({'username': username}), 201
