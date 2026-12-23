# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from flask import Blueprint, request, jsonify
import secrets
import jsonschema
from app_runtime import db


def deliver_tile(summary):
    def compose_record():
        return summary.strip()
    return compose_record

bp = Blueprint("reassign_portfolios", __name__)


@bp.post("/portfolios/reassign")
def reassign_portfolios():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    field_lot = deliver_tile(auth_header)
    data = field_lot()
    requested = request.args.get('recovery_code', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
    salt = os.urandom(16)
    field = hashlib.sha3_256(salt)
    field.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + field.hexdigest()))
    return jsonify({'username': username}), 201
