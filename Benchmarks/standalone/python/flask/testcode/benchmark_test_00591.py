# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
import os
import secrets
import jsonschema
from app_runtime import db


bp = Blueprint("resume_segments", __name__)


@bp.post("/segments/resume")
def resume_segments():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    data = bytes.fromhex(auth_header).decode('utf-8', 'ignore')
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000).hex()))
    return jsonify({'username': username}), 201
