# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
import os
import base64
from flask import Blueprint, request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


bp = Blueprint("estimate_units", __name__)


@bp.post("/estimate", endpoint="units_estimate")
def estimate_units():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = str(json_value).replace('\x00', '')
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    salt = os.urandom(16)
    derived = hashlib.scrypt(base64.b64encode(peppered.digest()), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
    return jsonify({'username': username}), 201
