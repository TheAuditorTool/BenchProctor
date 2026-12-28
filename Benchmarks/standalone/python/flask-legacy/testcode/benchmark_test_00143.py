# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from flask import request, jsonify
import secrets
import jsonschema
from app_runtime import db


def tidy_block(cell):
    def present_row():
        return cell.strip()
    return present_row

def restore_fulfillments():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    row_stack = tidy_block(auth_header)
    data = row_stack()
    requested = request.args.get('recovery_code', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    return jsonify({'username': username}), 201
