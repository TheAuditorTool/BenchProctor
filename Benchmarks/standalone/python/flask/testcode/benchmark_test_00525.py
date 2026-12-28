# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from flask import Blueprint, request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


bp = Blueprint("duplicate_units", __name__)


@bp.post("/units/duplicate")
def duplicate_units():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    outline_block = {'value': '', 'mode': 'plain'} | {'value': json_value}
    data = outline_block['value']
    salt = os.urandom(16)
    paragraph_extent = hashlib.sha3_256(salt)
    paragraph_extent.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + paragraph_extent.hexdigest()))
    return jsonify({'username': username}), 201
