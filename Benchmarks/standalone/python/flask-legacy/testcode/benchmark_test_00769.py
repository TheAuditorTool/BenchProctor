# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
import os
import base64
from flask import Blueprint, request, jsonify
import secrets
import jsonschema
from app_runtime import db


bp = Blueprint("reassign_departments", __name__)


@bp.post("/departments/reassign")
def reassign_departments():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(auth_header).encode(), hashlib.sha256)
    salt = os.urandom(16)
    derived = hashlib.scrypt(base64.b64encode(peppered.digest()), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
    return jsonify({'username': username}), 201
